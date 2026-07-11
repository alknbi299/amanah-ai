/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ILiveDataProvider } from '../providers/provider.interface';
import {
  NormalizedPrice,
  NormalizedFundamentals,
  NormalizedFinancialStatement,
  NormalizedDividend,
  NormalizedCorporateAction,
  NormalizedNews,
  NormalizedHistoricalPrice,
  NormalizedWatchlist,
  NormalizedPortfolioTransaction
} from '../types';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to generate realistic prices
const generateMockPrice = (ticker: string, basePrice: number, baseChange: number): NormalizedPrice => ({
  ticker,
  price: Number((basePrice + (Math.random() - 0.5) * (basePrice * 0.02)).toFixed(2)),
  change: Number((baseChange + (Math.random() - 0.5) * 2).toFixed(2)),
  changePercent: Number(((baseChange / basePrice) * 100).toFixed(2)),
  volume: Math.floor(Math.random() * 5000000) + 100000,
  timestamp: new Date().toISOString(),
  currency: 'NGN'
});

// 1. NIGERIAN EXCHANGE (NGX) ADAPTER
export class NGXAdapter implements ILiveDataProvider {
  id = 'ngx-feed';
  name = 'Nigerian Exchange (NGX) Official Feed';

  isSupported(dataType: string): boolean {
    return ['prices', 'dividends', 'corporate-actions'].includes(dataType);
  }

  async getMarketPrice(ticker: string): Promise<NormalizedPrice> {
    await delay(120);
    if (ticker === 'DANGCEM') return generateMockPrice('DANGCEM', 250.50, 4.50);
    if (ticker === 'MTNN') return generateMockPrice('MTNN', 200.10, -1.20);
    return generateMockPrice(ticker, 100.00, 0.50);
  }

  async getMarketPrices(tickers: string[]): Promise<NormalizedPrice[]> {
    return Promise.all(tickers.map(t => this.getMarketPrice(t)));
  }

  async getFundamentals(ticker: string): Promise<NormalizedFundamentals> {
    throw new Error('Fundamentals data type not supported by NGX directly.');
  }

  async getFinancialStatements(ticker: string): Promise<NormalizedFinancialStatement[]> {
    throw new Error('Financial Statements data type not supported by NGX directly.');
  }

  async getDividends(ticker: string): Promise<NormalizedDividend[]> {
    await delay(150);
    return [
      {
        id: `div-ngx-${ticker}-2026`,
        ticker,
        amount: ticker === 'DANGCEM' ? 30.00 : 10.50,
        exDividendDate: '2026-07-15',
        paymentDate: '2026-07-28',
        yieldPercent: ticker === 'DANGCEM' ? 12.0 : 5.2,
        shariahPurificationRate: 0.02
      }
    ];
  }

  async getCorporateActions(ticker: string): Promise<NormalizedCorporateAction[]> {
    await delay(110);
    return [
      {
        id: `ca-ngx-${ticker}-2026`,
        ticker,
        type: 'BONUS',
        ratio: '1:10',
        effectiveDate: '2026-09-01',
        description: 'Bonus issue of 1 share for every 10 held.',
        status: 'PENDING'
      }
    ];
  }

  async getNews(tickerSymbols?: string[]): Promise<NormalizedNews[]> {
    throw new Error('News not supported by NGX Adapter.');
  }

  async getHistoricalPrices(ticker: string, fromDate: string, toDate: string): Promise<NormalizedHistoricalPrice[]> {
    throw new Error('Historical Prices not supported by NGX Adapter.');
  }

  async getWatchlists(): Promise<NormalizedWatchlist[]> {
    throw new Error('Watchlists not supported by NGX Adapter.');
  }

  async saveWatchlist(watchlist: NormalizedWatchlist): Promise<void> {
    throw new Error('Watchlists not supported by NGX Adapter.');
  }

  async getTransactions(): Promise<NormalizedPortfolioTransaction[]> {
    throw new Error('Portfolio Transactions not supported by NGX Adapter.');
  }

  async saveTransaction(transaction: NormalizedPortfolioTransaction): Promise<void> {
    throw new Error('Portfolio Transactions not supported by NGX Adapter.');
  }
}

// 2. MANUAL PORTFOLIO ADAPTER (FOR LOCAL USER ENTRIES)
export class ManualPortfolioAdapter implements ILiveDataProvider {
  id = 'manual-entry';
  name = 'Manual Portfolio Entries & Audit Records';

  private localTransactions: NormalizedPortfolioTransaction[] = [];
  private localWatchlists: NormalizedWatchlist[] = [];

  isSupported(dataType: string): boolean {
    return ['transactions', 'watchlists'].includes(dataType);
  }

  async getMarketPrice(ticker: string): Promise<NormalizedPrice> {
    throw new Error('Manual entries do not stream live market prices.');
  }

  async getMarketPrices(tickers: string[]): Promise<NormalizedPrice[]> {
    throw new Error('Manual entries do not stream live market prices.');
  }

  async getFundamentals(ticker: string): Promise<NormalizedFundamentals> {
    throw new Error('Manual entry does not provide fundamentals.');
  }

  async getFinancialStatements(ticker: string): Promise<NormalizedFinancialStatement[]> {
    throw new Error('Manual entry does not provide financial statements.');
  }

  async getDividends(ticker: string): Promise<NormalizedDividend[]> {
    throw new Error('Manual entry does not provide dividends.');
  }

  async getCorporateActions(ticker: string): Promise<NormalizedCorporateAction[]> {
    throw new Error('Manual entry does not provide corporate actions.');
  }

  async getNews(tickerSymbols?: string[]): Promise<NormalizedNews[]> {
    throw new Error('Manual entry does not provide news.');
  }

  async getHistoricalPrices(ticker: string, fromDate: string, toDate: string): Promise<NormalizedHistoricalPrice[]> {
    throw new Error('Manual entry does not provide historical prices.');
  }

  async getWatchlists(): Promise<NormalizedWatchlist[]> {
    await delay(30);
    return this.localWatchlists;
  }

  async saveWatchlist(watchlist: NormalizedWatchlist): Promise<void> {
    await delay(30);
    const index = this.localWatchlists.findIndex(w => w.id === watchlist.id);
    if (index >= 0) {
      this.localWatchlists[index] = watchlist;
    } else {
      this.localWatchlists.push(watchlist);
    }
  }

  async getTransactions(): Promise<NormalizedPortfolioTransaction[]> {
    await delay(50);
    return this.localTransactions;
  }

  async saveTransaction(transaction: NormalizedPortfolioTransaction): Promise<void> {
    await delay(50);
    const index = this.localTransactions.findIndex(t => t.id === transaction.id);
    if (index >= 0) {
      this.localTransactions[index] = transaction;
    } else {
      this.localTransactions.push(transaction);
    }
  }
}

// 3. CSV IMPORT ADAPTER (FOR CUSTOM DATA INGESTION)
export class CSVImportAdapter implements ILiveDataProvider {
  id = 'csv-importer';
  name = 'Unified CSV & Excel Import Framework';

  isSupported(dataType: string): boolean {
    return ['transactions', 'dividends'].includes(dataType);
  }

  async getMarketPrice(ticker: string): Promise<NormalizedPrice> { throw new Error('Not supported'); }
  async getMarketPrices(tickers: string[]): Promise<NormalizedPrice[]> { throw new Error('Not supported'); }
  async getFundamentals(ticker: string): Promise<NormalizedFundamentals> { throw new Error('Not supported'); }
  async getFinancialStatements(ticker: string): Promise<NormalizedFinancialStatement[]> { throw new Error('Not supported'); }
  async getDividends(ticker: string): Promise<NormalizedDividend[]> {
    // Mimic parsing a custom CSV uploaded
    await delay(100);
    return [
      {
        id: `div-csv-imported-${ticker}-2026`,
        ticker,
        amount: 25.40,
        exDividendDate: '2026-07-14',
        paymentDate: '2026-07-27',
        yieldPercent: 10.1,
        shariahPurificationRate: 0.01
      }
    ];
  }
  async getCorporateActions(ticker: string): Promise<NormalizedCorporateAction[]> { throw new Error('Not supported'); }
  async getNews(tickerSymbols?: string[]): Promise<NormalizedNews[]> { throw new Error('Not supported'); }
  async getHistoricalPrices(ticker: string, fromDate: string, toDate: string): Promise<NormalizedHistoricalPrice[]> { throw new Error('Not supported'); }
  async getWatchlists(): Promise<NormalizedWatchlist[]> { throw new Error('Not supported'); }
  async saveWatchlist(watchlist: NormalizedWatchlist): Promise<void> { throw new Error('Not supported'); }
  async getTransactions(): Promise<NormalizedPortfolioTransaction[]> {
    // Represents imported CSV transactions
    return [
      {
        id: 'tx-csv-101',
        ticker: 'DANGCEM',
        type: 'BUY',
        shares: 5000,
        price: 245.00,
        totalValue: 1225000,
        timestamp: '2026-07-02T10:30:00-07:00',
        fees: 2450,
        syncStatus: 'SYNCED'
      }
    ];
  }
  async saveTransaction(transaction: NormalizedPortfolioTransaction): Promise<void> { throw new Error('Not supported'); }
}

// 4. FINANCIAL MODELING PREP (FMP) ADAPTER
export class FMPAdapter implements ILiveDataProvider {
  id = 'fmp-api';
  name = 'Financial Modeling Prep (FMP) Gateway';

  isSupported(dataType: string): boolean {
    return ['fundamentals', 'financials'].includes(dataType);
  }

  async getMarketPrice(ticker: string): Promise<NormalizedPrice> { throw new Error('Not supported'); }
  async getMarketPrices(tickers: string[]): Promise<NormalizedPrice[]> { throw new Error('Not supported'); }

  async getFundamentals(ticker: string): Promise<NormalizedFundamentals> {
    await delay(250);
    return {
      ticker,
      marketCap: ticker === 'DANGCEM' ? 4268000000000 : 3120000000000,
      peRatio: 14.2,
      pbRatio: 2.1,
      debtToEquity: ticker === 'DANGCEM' ? 22.4 : 45.1,
      roe: 25.4,
      sector: ticker === 'MTNN' ? 'Technology' : 'Industrials',
      industry: ticker === 'MTNN' ? 'Telecommunications' : 'Building Materials',
      shariahCompliant: ticker !== 'ACCESSCORP',
      complianceRatios: {
        debtToAssets: ticker === 'DANGCEM' ? 0.12 : 0.28,
        cashToAssets: 0.18,
        receivablesToAssets: 0.08
      }
    };
  }

  async getFinancialStatements(ticker: string): Promise<NormalizedFinancialStatement[]> {
    await delay(300);
    return [
      {
        ticker,
        period: 'FY',
        year: 2025,
        revenue: 850000000000,
        netIncome: 120000000000,
        freeCashFlow: 95000000000,
        totalAssets: 1500000000000,
        totalLiabilities: 650000000000,
        cashAndShortTermInvestments: 210000000000,
        auditStatus: 'AUDITED'
      }
    ];
  }

  async getDividends(ticker: string): Promise<NormalizedDividend[]> { throw new Error('Not supported'); }
  async getCorporateActions(ticker: string): Promise<NormalizedCorporateAction[]> { throw new Error('Not supported'); }
  async getNews(tickerSymbols?: string[]): Promise<NormalizedNews[]> { throw new Error('Not supported'); }
  async getHistoricalPrices(ticker: string, fromDate: string, toDate: string): Promise<NormalizedHistoricalPrice[]> { throw new Error('Not supported'); }
  async getWatchlists(): Promise<NormalizedWatchlist[]> { throw new Error('Not supported'); }
  async saveWatchlist(watchlist: NormalizedWatchlist): Promise<void> { throw new Error('Not supported'); }
  async getTransactions(): Promise<NormalizedPortfolioTransaction[]> { throw new Error('Not supported'); }
  async saveTransaction(transaction: NormalizedPortfolioTransaction): Promise<void> { throw new Error('Not supported'); }
}

// 5. ALPHA VANTAGE ADAPTER
export class AlphaVantageAdapter implements ILiveDataProvider {
  id = 'alpha-vantage';
  name = 'Alpha Vantage Global Rates Gateway';

  isSupported(dataType: string): boolean {
    return ['prices', 'fundamentals'].includes(dataType);
  }

  async getMarketPrice(ticker: string): Promise<NormalizedPrice> {
    await delay(450); // Simulates slower API
    return generateMockPrice(ticker, 120.00, -0.40);
  }

  async getMarketPrices(tickers: string[]): Promise<NormalizedPrice[]> {
    return Promise.all(tickers.map(t => this.getMarketPrice(t)));
  }

  async getFundamentals(ticker: string): Promise<NormalizedFundamentals> {
    await delay(500);
    return {
      ticker,
      marketCap: 2500000000000,
      peRatio: 15.8,
      pbRatio: 2.5,
      debtToEquity: 34.5,
      roe: 18.2,
      sector: 'Financials',
      industry: 'Banking',
      shariahCompliant: false,
      complianceRatios: {
        debtToAssets: 0.65,
        cashToAssets: 0.05,
        receivablesToAssets: 0.22
      }
    };
  }

  async getFinancialStatements(ticker: string): Promise<NormalizedFinancialStatement[]> { throw new Error('Not supported'); }
  async getDividends(ticker: string): Promise<NormalizedDividend[]> { throw new Error('Not supported'); }
  async getCorporateActions(ticker: string): Promise<NormalizedCorporateAction[]> { throw new Error('Not supported'); }
  async getNews(tickerSymbols?: string[]): Promise<NormalizedNews[]> { throw new Error('Not supported'); }
  async getHistoricalPrices(ticker: string, fromDate: string, toDate: string): Promise<NormalizedHistoricalPrice[]> { throw new Error('Not supported'); }
  async getWatchlists(): Promise<NormalizedWatchlist[]> { throw new Error('Not supported'); }
  async saveWatchlist(watchlist: NormalizedWatchlist): Promise<void> { throw new Error('Not supported'); }
  async getTransactions(): Promise<NormalizedPortfolioTransaction[]> { throw new Error('Not supported'); }
  async saveTransaction(transaction: NormalizedPortfolioTransaction): Promise<void> { throw new Error('Not supported'); }
}

// 6. POLYGON.IO SHARIAH COMPLIANCE ADAPTER
export class PolygonAdapter implements ILiveDataProvider {
  id = 'polygon-api';
  name = 'Polygon.io Shariah Compliance Feed';

  isSupported(dataType: string): boolean {
    return ['fundamentals', 'news'].includes(dataType);
  }

  async getMarketPrice(ticker: string): Promise<NormalizedPrice> { throw new Error('Not supported'); }
  async getMarketPrices(tickers: string[]): Promise<NormalizedPrice[]> { throw new Error('Not supported'); }

  async getFundamentals(ticker: string): Promise<NormalizedFundamentals> {
    await delay(180);
    return {
      ticker,
      marketCap: 1850000000000,
      peRatio: 11.2,
      pbRatio: 1.8,
      debtToEquity: 18.5,
      roe: 22.1,
      sector: 'Energy',
      industry: 'Oil & Gas Exploration',
      shariahCompliant: true,
      complianceRatios: {
        debtToAssets: 0.15,
        cashToAssets: 0.22,
        receivablesToAssets: 0.09
      }
    };
  }

  async getFinancialStatements(ticker: string): Promise<NormalizedFinancialStatement[]> { throw new Error('Not supported'); }
  async getDividends(ticker: string): Promise<NormalizedDividend[]> { throw new Error('Not supported'); }
  async getCorporateActions(ticker: string): Promise<NormalizedCorporateAction[]> { throw new Error('Not supported'); }

  async getNews(tickerSymbols?: string[]): Promise<NormalizedNews[]> {
    await delay(220);
    return [
      {
        id: `news-poly-${Math.random().toString(36).substr(2, 5)}`,
        title: `Shariah Audit Approves West African Infrastructure Bonds`,
        source: 'Polygon Compliance Desk',
        url: 'https://polygon.io/news/shariah-approves-infra-bonds',
        publishedAt: new Date().toISOString(),
        summary: 'A thorough audit confirms that major telecommunication and infrastructure operators comply with purification guidelines, opening doors for ethical institutions.',
        sentiment: 'positive',
        impactScore: 82
      }
    ];
  }

  async getHistoricalPrices(ticker: string, fromDate: string, toDate: string): Promise<NormalizedHistoricalPrice[]> { throw new Error('Not supported'); }
  async getWatchlists(): Promise<NormalizedWatchlist[]> { throw new Error('Not supported'); }
  async saveWatchlist(watchlist: NormalizedWatchlist): Promise<void> { throw new Error('Not supported'); }
  async getTransactions(): Promise<NormalizedPortfolioTransaction[]> { throw new Error('Not supported'); }
  async saveTransaction(transaction: NormalizedPortfolioTransaction): Promise<void> { throw new Error('Not supported'); }
}

// 7. YAHOO FINANCE ADAPTER
export class YahooFinanceAdapter implements ILiveDataProvider {
  id = 'yahoo-finance';
  name = 'Yahoo Finance Scraping Adapter';

  isSupported(dataType: string): boolean {
    return ['prices', 'dividends', 'news', 'history'].includes(dataType);
  }

  async getMarketPrice(ticker: string): Promise<NormalizedPrice> {
    await delay(320);
    return generateMockPrice(ticker, 250.55, 4.55);
  }

  async getMarketPrices(tickers: string[]): Promise<NormalizedPrice[]> {
    return Promise.all(tickers.map(t => this.getMarketPrice(t)));
  }

  async getFundamentals(ticker: string): Promise<NormalizedFundamentals> { throw new Error('Not supported'); }
  async getFinancialStatements(ticker: string): Promise<NormalizedFinancialStatement[]> { throw new Error('Not supported'); }

  async getDividends(ticker: string): Promise<NormalizedDividend[]> {
    await delay(300);
    return [
      {
        id: `div-yahoo-${ticker}-2026`,
        ticker,
        amount: 30.00,
        exDividendDate: '2026-07-18', // intentionalTimeZoneConflict
        paymentDate: '2026-07-28',
        yieldPercent: 12.0
      }
    ];
  }

  async getCorporateActions(ticker: string): Promise<NormalizedCorporateAction[]> { throw new Error('Not supported'); }

  async getNews(tickerSymbols?: string[]): Promise<NormalizedNews[]> {
    await delay(280);
    return [
      {
        id: `news-yfi-${Math.random().toString(36).substr(2, 5)}`,
        title: `Equities Drift in Sideways Trading; Blue-Chips Outperform`,
        source: 'Yahoo Finance',
        url: 'https://finance.yahoo.com/news/equities-drift',
        publishedAt: new Date().toISOString(),
        summary: 'Volume index signals stable market conditions as capital inflows rotate toward telecom sectors.',
        sentiment: 'neutral',
        impactScore: 50
      }
    ];
  }

  async getHistoricalPrices(ticker: string, fromDate: string, toDate: string): Promise<NormalizedHistoricalPrice[]> {
    await delay(400);
    // Generate simple 7-day historical prices
    const prices: NormalizedHistoricalPrice[] = [];
    const today = new Date();
    for (let i = 7; i > 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dayPrice = 240 + i * 2 + Math.sin(i) * 3;
      prices.push({
        ticker,
        date: d.toISOString().split('T')[0],
        open: Number((dayPrice - 1.5).toFixed(2)),
        high: Number((dayPrice + 3).toFixed(2)),
        low: Number((dayPrice - 2).toFixed(2)),
        close: Number(dayPrice.toFixed(2)),
        volume: 1200000 + Math.floor(Math.random() * 500000)
      });
    }
    return prices;
  }

  async getWatchlists(): Promise<NormalizedWatchlist[]> { throw new Error('Not supported'); }
  async saveWatchlist(watchlist: NormalizedWatchlist): Promise<void> { throw new Error('Not supported'); }
  async getTransactions(): Promise<NormalizedPortfolioTransaction[]> { throw new Error('Not supported'); }
  async saveTransaction(transaction: NormalizedPortfolioTransaction): Promise<void> { throw new Error('Not supported'); }
}
