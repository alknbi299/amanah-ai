/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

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

export interface IMarketPricesProvider {
  getMarketPrice(ticker: string): Promise<NormalizedPrice>;
  getMarketPrices(tickers: string[]): Promise<NormalizedPrice[]>;
}

export interface ICompanyFundamentalsProvider {
  getFundamentals(ticker: string): Promise<NormalizedFundamentals>;
}

export interface IFinancialStatementsProvider {
  getFinancialStatements(ticker: string): Promise<NormalizedFinancialStatement[]>;
}

export interface IDividendsProvider {
  getDividends(ticker: string): Promise<NormalizedDividend[]>;
}

export interface ICorporateActionsProvider {
  getCorporateActions(ticker: string): Promise<NormalizedCorporateAction[]>;
}

export interface INewsProvider {
  getNews(tickerSymbols?: string[]): Promise<NormalizedNews[]>;
}

export interface IHistoricalPricesProvider {
  getHistoricalPrices(ticker: string, fromDate: string, toDate: string): Promise<NormalizedHistoricalPrice[]>;
}

export interface IWatchlistsProvider {
  getWatchlists(): Promise<NormalizedWatchlist[]>;
  saveWatchlist(watchlist: NormalizedWatchlist): Promise<void>;
}

export interface IPortfolioTransactionsProvider {
  getTransactions(): Promise<NormalizedPortfolioTransaction[]>;
  saveTransaction(transaction: NormalizedPortfolioTransaction): Promise<void>;
}

export interface ILiveDataProvider 
  extends IMarketPricesProvider,
          ICompanyFundamentalsProvider,
          IFinancialStatementsProvider,
          IDividendsProvider,
          ICorporateActionsProvider,
          INewsProvider,
          IHistoricalPricesProvider,
          IWatchlistsProvider,
          IPortfolioTransactionsProvider {
  id: string;
  name: string;
  isSupported(dataType: string): boolean;
}
