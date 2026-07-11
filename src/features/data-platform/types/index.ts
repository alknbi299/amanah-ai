/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// --- NORMALIZED DATA MODELS ---

export interface NormalizedPrice {
  ticker: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  timestamp: string;
  currency: string;
}

export interface NormalizedFundamentals {
  ticker: string;
  marketCap: number;
  peRatio: number;
  pbRatio: number;
  debtToEquity: number;
  roe: number;
  sector: string;
  industry: string;
  shariahCompliant: boolean;
  complianceRatios?: {
    debtToAssets: number;
    cashToAssets: number;
    receivablesToAssets: number;
  };
}

export interface NormalizedFinancialStatement {
  ticker: string;
  period: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'FY';
  year: number;
  revenue: number;
  netIncome: number;
  freeCashFlow: number;
  totalAssets: number;
  totalLiabilities: number;
  cashAndShortTermInvestments: number;
  auditStatus: 'AUDITED' | 'UNAUDITED' | 'QUALIFIED';
}

export interface NormalizedDividend {
  id: string;
  ticker: string;
  amount: number;
  exDividendDate: string;
  paymentDate: string;
  yieldPercent: number;
  shariahPurificationRate?: number; // Shariah purification tax rate if non-compliant cash exists
}

export type CorporateActionType = 'SPLIT' | 'MERGER' | 'BONUS' | 'CAPITAL_REDUCTION' | 'DIVIDEND_IN_SPECIE';

export interface NormalizedCorporateAction {
  id: string;
  ticker: string;
  type: CorporateActionType;
  ratio: string; // e.g., "1:5" for splits or bonus shares
  effectiveDate: string;
  description: string;
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
}

export interface NormalizedNews {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  summary: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  impactScore: number; // 0-100 rating of price impact
}

export interface NormalizedHistoricalPrice {
  ticker: string;
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface NormalizedWatchlist {
  id: string;
  name: string;
  tickerSymbols: string[];
  createdAt: string;
}

export interface NormalizedPortfolioTransaction {
  id: string;
  holdingId?: string;
  ticker: string;
  type: 'BUY' | 'SELL';
  shares: number;
  price: number;
  totalValue: number;
  timestamp: string;
  fees: number;
  syncStatus: 'SYNCED' | 'PENDING' | 'FAILED';
}

// --- DATA QUALITY & MONITORING ---

export interface DataQuality {
  source: string;
  freshnessMinutes: number; // minutes since update
  completenessScore: number; // 0 to 100
  reliabilityScore: number; // 0 to 100
  lastUpdated: string;
  validationStatus: 'VALID' | 'WARNING' | 'INVALID';
  syncStatus: 'SYNCED' | 'OUT_OF_SYNC' | 'PENDING';
  confidenceScore: number; // calculated composite 0 to 100
  validationMessages: string[];
}

// --- PROVIDER REGISTRY & HEALTH ---

export type ProviderType = 'feed' | 'manual' | 'file' | 'api';

export interface ProviderHealth {
  id: string;
  name: string;
  type: ProviderType;
  status: 'online' | 'offline' | 'degraded' | 'syncing';
  lastSuccessfulSync: string;
  lastFailedSync: string | null;
  avgResponseTimeMs: number;
  recordsUpdatedCount: number;
  validationErrorsCount: number;
  errorMessage: string | null;
}

// --- CONFLICT RESOLUTION ---

export interface DataConflict {
  id: string;
  ticker: string;
  fieldName: string;
  providerA: string;
  valueProviderA: string | number;
  providerB: string;
  valueProviderB: string | number;
  severity: 'low' | 'medium' | 'high';
  explanation: string;
  resolved: boolean;
  resolvedValue?: string | number;
  resolvedBy?: 'manual' | 'auto-algorithm' | 'none';
  resolvedAt?: string;
}

// --- SYNC ENGINE ---

export interface SyncLog {
  id: string;
  providerId: string;
  type: 'initial' | 'incremental' | 'manual';
  status: 'success' | 'failed' | 'running';
  timestamp: string;
  durationMs: number;
  recordsCount: number;
  errorMessage?: string;
}

export interface RetryQueueItem {
  id: string;
  providerId: string;
  action: string;
  params: any;
  retryCount: number;
  maxRetries: number;
  nextRetryAt: string;
  errorMessage: string;
}

// --- OFFLINE SUPPORT ---

export interface CacheItem<T> {
  data: T;
  cachedAt: string;
  expiresAt: string;
}

export interface OfflineQueueItem {
  id: string;
  action: 'CREATE_TRANSACTION' | 'UPDATE_HOLDING' | 'SYNC_WATCHLIST';
  payload: any;
  timestamp: string;
}

// --- IMPORT MODELS ---

export interface CSVImportSchema {
  fields: string[];
  requiredFields: string[];
  delimiter: string;
}

export interface CSVImportResult {
  fileName: string;
  successCount: number;
  failureCount: number;
  errors: { row: number; column: string; message: string }[];
  importedTickers: string[];
}
