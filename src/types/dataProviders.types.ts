/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Stock, HistoricalPricePoint, CorporateAction, DividendHistoryItem } from './stock.types';
import { NewsItem } from './news.types';

/**
 * Common payload envelope for future real-time and bulk ingestion endpoints
 */
export interface DataProviderPayload<T> {
  providerName: string;
  timestamp: string;
  success: boolean;
  errorCode?: string;
  data: T;
}

/**
 * Standard interfaces for future live feed connectors
 */
export interface INGXDataProvider {
  fetchOfficialDailySummary(): Promise<DataProviderPayload<Stock[]>>;
  fetchTickerFilings(ticker: string): Promise<DataProviderPayload<CorporateAction[]>>;
}

export interface IBambooDataProvider {
  fetchFractionalOrderBook(ticker: string): Promise<DataProviderPayload<{ bid: number; ask: number; size: number }>>;
  fetchNigerianEquitiesList(): Promise<DataProviderPayload<string[]>>;
}

export interface IRefinitivDataProvider {
  fetchFullShariahScreeningScores(ticker: string): Promise<DataProviderPayload<{
    purificationRatios: Record<string, number>;
    governanceGrade: string;
    auditComplianceFlags: string[];
  }>>;
}

export interface ITradingViewDataProvider {
  getWidgetConfiguration(ticker: string): Promise<DataProviderPayload<{
    theme: 'light' | 'dark';
    symbol: string;
    interval: string;
    timezone: string;
  }>>;
}

export interface IAlphaVantageDataProvider {
  fetchTimeHistory(ticker: string, interval: '1D' | '1W' | '1M'): Promise<DataProviderPayload<HistoricalPricePoint[]>>;
}

export interface IPolygonDataProvider {
  fetchRealTimePrice(ticker: string): Promise<DataProviderPayload<number>>;
  fetchDailyVolumeMetrics(ticker: string): Promise<DataProviderPayload<{ volume: number; turnoverValue: number }>>;
}

export interface IFinancialModelingPrepDataProvider {
  fetchIncomeStatement(ticker: string, period: 'quarter' | 'annual'): Promise<DataProviderPayload<any>>;
  fetchBalanceSheet(ticker: string, period: 'quarter' | 'annual'): Promise<DataProviderPayload<any>>;
}

export interface IYahooFinanceDataProvider {
  fetchQuoteSummary(ticker: string): Promise<DataProviderPayload<{
    fiftyTwoWeekHigh: number;
    fiftyTwoWeekLow: number;
    dividendYield: number;
    trailingPE: number;
  }>>;
}

export interface ICustomApiDataProvider {
  queryAmanahExchange(ticker: string): Promise<DataProviderPayload<{
    verifiedHalalPremium: number;
    ethicalCapitalizationRank: number;
  }>>;
}
