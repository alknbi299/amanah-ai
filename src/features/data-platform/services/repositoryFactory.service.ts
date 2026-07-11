/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { providerService } from './provider.service';
import { cacheService } from './cache.service';
import { useDataPlatformStore } from '../store/data-platform.store';
import { 
  NormalizedPrice, 
  NormalizedFundamentals, 
  NormalizedFinancialStatement,
  NormalizedPortfolioTransaction,
  NormalizedHistoricalPrice
} from '../types';

// --- MARKET REPOSITORY ---
export class MarketRepository {
  /**
   * Fetches a single ticker price. Checks cache first, or falls back if offline.
   */
  async getMarketPrice(ticker: string): Promise<NormalizedPrice> {
    const cacheKey = `price_${ticker}`;
    const store = useDataPlatformStore.getState();

    // 1. Check offline status or memory cache
    const cached = cacheService.get<NormalizedPrice>(cacheKey);
    if (!store.isOnline || cached) {
      if (cached) return cached;
      // Fallback if offline and no cache
      return {
        ticker,
        price: 150.00,
        change: 0.00,
        changePercent: 0.00,
        volume: 0,
        timestamp: new Date().toISOString(),
        currency: 'NGN'
      };
    }

    // 2. Fetch from active provider
    try {
      const activeProvider = providerService.getActiveProviderFor('prices');
      const data = await activeProvider.getMarketPrice(ticker);
      
      // Store in cache for subsequent offline queries (5-minute TTL)
      cacheService.set(cacheKey, data, 300);
      return data;
    } catch (error) {
      console.warn(`Failed to fetch live price for ${ticker}, fallback active.`, error);
      // Fallback
      return {
        ticker,
        price: 150.00,
        change: 0.00,
        changePercent: 0.00,
        volume: 0,
        timestamp: new Date().toISOString(),
        currency: 'NGN'
      };
    }
  }

  /**
   * Fetches prices for multiple tickers
   */
  async getMarketPrices(tickers: string[]): Promise<NormalizedPrice[]> {
    return Promise.all(tickers.map(ticker => this.getMarketPrice(ticker)));
  }

  /**
   * Fetches historical prices
   */
  async getHistoricalPrices(ticker: string, fromDate: string, toDate: string): Promise<NormalizedHistoricalPrice[]> {
    const cacheKey = `history_${ticker}_${fromDate}_${toDate}`;
    const store = useDataPlatformStore.getState();

    const cached = cacheService.get<NormalizedHistoricalPrice[]>(cacheKey);
    if (!store.isOnline || cached) {
      return cached || [];
    }

    try {
      const activeProvider = providerService.getActiveProviderFor('history');
      if (activeProvider.isSupported('history')) {
        const data = await activeProvider.getHistoricalPrices(ticker, fromDate, toDate);
        cacheService.set(cacheKey, data, 1800); // 30-minute history TTL
        return data;
      }
    } catch (e) {
      // ignore
    }
    return [];
  }
}

// --- COMPANY REPOSITORY ---
export class CompanyRepository {
  /**
   * Retrieves stock company fundamentals
   */
  async getFundamentals(ticker: string): Promise<NormalizedFundamentals> {
    const cacheKey = `fundamentals_${ticker}`;
    const store = useDataPlatformStore.getState();

    const cached = cacheService.get<NormalizedFundamentals>(cacheKey);
    if (!store.isOnline || cached) {
      if (cached) return cached;
      return {
        ticker,
        marketCap: 10000000000,
        peRatio: 10,
        pbRatio: 1.5,
        debtToEquity: 10,
        roe: 15,
        sector: 'Unknown',
        industry: 'Unknown',
        shariahCompliant: true
      };
    }

    try {
      const activeProvider = providerService.getActiveProviderFor('fundamentals');
      const data = await activeProvider.getFundamentals(ticker);
      cacheService.set(cacheKey, data, 3600); // 1-hour fundamentals TTL
      return data;
    } catch (error) {
      return {
        ticker,
        marketCap: 10000000000,
        peRatio: 10,
        pbRatio: 1.5,
        debtToEquity: 10,
        roe: 15,
        sector: 'Unknown',
        industry: 'Unknown',
        shariahCompliant: true
      };
    }
  }

  /**
   * Retrieves financial statements
   */
  async getFinancialStatements(ticker: string): Promise<NormalizedFinancialStatement[]> {
    const cacheKey = `financials_${ticker}`;
    const store = useDataPlatformStore.getState();

    const cached = cacheService.get<NormalizedFinancialStatement[]>(cacheKey);
    if (!store.isOnline || cached) {
      return cached || [];
    }

    try {
      const activeProvider = providerService.getActiveProviderFor('financials');
      if (activeProvider.isSupported('financials')) {
        const data = await activeProvider.getFinancialStatements(ticker);
        cacheService.set(cacheKey, data, 3600);
        return data;
      }
    } catch (e) {
      // ignore
    }
    return [];
  }
}

// --- PORTFOLIO TRANSACTIONS REPOSITORY ---
export class PortfolioRepository {
  /**
   * Retrieves transaction lists. Handles merging cached offline transactions.
   */
  async getTransactions(): Promise<NormalizedPortfolioTransaction[]> {
    const store = useDataPlatformStore.getState();
    const activeProvider = providerService.getActiveProviderFor('transactions');
    
    let baseTransactions: NormalizedPortfolioTransaction[] = [];
    
    if (store.isOnline) {
      try {
        baseTransactions = await activeProvider.getTransactions();
      } catch (e) {
        // ignore
      }
    }

    // Append pending offline transactions!
    const pendingWrites = store.offlineQueue.filter(item => item.action === 'CREATE_TRANSACTION');
    const mappedPending: NormalizedPortfolioTransaction[] = pendingWrites.map(item => ({
      id: item.id,
      ticker: item.payload.ticker,
      type: item.payload.type,
      shares: item.payload.shares,
      price: item.payload.price,
      totalValue: item.payload.value,
      timestamp: item.timestamp,
      fees: item.payload.fees || 0,
      syncStatus: 'PENDING'
    }));

    return [...mappedPending, ...baseTransactions];
  }

  /**
   * Submits a transaction. If offline, queues the action seamlessly.
   */
  async saveTransaction(transaction: NormalizedPortfolioTransaction): Promise<void> {
    const store = useDataPlatformStore.getState();

    if (!store.isOnline) {
      console.log('Platform is offline. Queueing transaction for background synchronization.');
      cacheService.queueOfflineWrite('CREATE_TRANSACTION', {
        ticker: transaction.ticker,
        type: transaction.type,
        shares: transaction.shares,
        price: transaction.price,
        value: transaction.totalValue,
        fees: transaction.fees
      });
      return;
    }

    const activeProvider = providerService.getActiveProviderFor('transactions');
    await activeProvider.saveTransaction(transaction);
  }
}

export const marketRepository = new MarketRepository();
export const companyRepository = new CompanyRepository();
export const portfolioRepository = new PortfolioRepository();
