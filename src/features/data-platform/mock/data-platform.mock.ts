/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProviderHealth, SyncLog, DataConflict, DataQuality } from '../types';

export const INITIAL_PROVIDERS: ProviderHealth[] = [
  {
    id: 'ngx-feed',
    name: 'Nigerian Exchange (NGX) Official Feed',
    type: 'feed',
    status: 'online',
    lastSuccessfulSync: '2026-07-05T13:30:00-07:00',
    lastFailedSync: null,
    avgResponseTimeMs: 142,
    recordsUpdatedCount: 1420,
    validationErrorsCount: 0,
    errorMessage: null
  },
  {
    id: 'manual-entry',
    name: 'Manual Portfolio Entries & Audit Records',
    type: 'manual',
    status: 'online',
    lastSuccessfulSync: '2026-07-05T12:00:00-07:00',
    lastFailedSync: null,
    avgResponseTimeMs: 12,
    recordsUpdatedCount: 45,
    validationErrorsCount: 0,
    errorMessage: null
  },
  {
    id: 'csv-importer',
    name: 'Unified CSV & Excel Import Framework',
    type: 'file',
    status: 'online',
    lastSuccessfulSync: '2026-07-04T18:15:00-07:00',
    lastFailedSync: null,
    avgResponseTimeMs: 85,
    recordsUpdatedCount: 120,
    validationErrorsCount: 2,
    errorMessage: null
  },
  {
    id: 'fmp-api',
    name: 'Financial Modeling Prep (FMP) Gateway',
    type: 'api',
    status: 'online',
    lastSuccessfulSync: '2026-07-05T13:45:00-07:00',
    lastFailedSync: '2026-07-05T09:15:00-07:00',
    avgResponseTimeMs: 280,
    recordsUpdatedCount: 890,
    validationErrorsCount: 1,
    errorMessage: null
  },
  {
    id: 'alpha-vantage',
    name: 'Alpha Vantage Global Rates Gateway',
    type: 'api',
    status: 'degraded',
    lastSuccessfulSync: '2026-07-05T13:10:00-07:00',
    lastFailedSync: '2026-07-05T13:40:00-07:00',
    avgResponseTimeMs: 640,
    recordsUpdatedCount: 350,
    validationErrorsCount: 5,
    errorMessage: 'Rate limit hit (Code: 429). Throttling active.'
  },
  {
    id: 'polygon-api',
    name: 'Polygon.io Shariah Compliance Feed',
    type: 'api',
    status: 'online',
    lastSuccessfulSync: '2026-07-05T13:48:00-07:00',
    lastFailedSync: null,
    avgResponseTimeMs: 195,
    recordsUpdatedCount: 1120,
    validationErrorsCount: 0,
    errorMessage: null
  },
  {
    id: 'yahoo-finance',
    name: 'Yahoo Finance Scraping Adapter',
    type: 'api',
    status: 'online',
    lastSuccessfulSync: '2026-07-05T13:50:00-07:00',
    lastFailedSync: null,
    avgResponseTimeMs: 412,
    recordsUpdatedCount: 2310,
    validationErrorsCount: 12,
    errorMessage: null
  }
];

export const INITIAL_SYNC_LOGS: SyncLog[] = [
  {
    id: 'sl-001',
    providerId: 'ngx-feed',
    type: 'incremental',
    status: 'success',
    timestamp: '2026-07-05T13:30:00-07:00',
    durationMs: 450,
    recordsCount: 142
  },
  {
    id: 'sl-002',
    providerId: 'polygon-api',
    type: 'incremental',
    status: 'success',
    timestamp: '2026-07-05T13:48:00-07:00',
    durationMs: 320,
    recordsCount: 95
  },
  {
    id: 'sl-003',
    providerId: 'alpha-vantage',
    type: 'incremental',
    status: 'failed',
    timestamp: '2026-07-05T13:40:00-07:00',
    durationMs: 890,
    recordsCount: 0,
    errorMessage: 'HTTP 429: Too Many Requests'
  },
  {
    id: 'sl-004',
    providerId: 'yahoo-finance',
    type: 'incremental',
    status: 'success',
    timestamp: '2026-07-05T13:20:00-07:00',
    durationMs: 1210,
    recordsCount: 450
  },
  {
    id: 'sl-005',
    providerId: 'fmp-api',
    type: 'initial',
    status: 'success',
    timestamp: '2026-07-05T08:00:00-07:00',
    durationMs: 4890,
    recordsCount: 1200
  }
];

export const INITIAL_CONFLICTS: DataConflict[] = [
  {
    id: 'cf-101',
    ticker: 'DANGCEM',
    fieldName: 'exDividendDate',
    providerA: 'ngx-feed',
    valueProviderA: '2026-07-15',
    providerB: 'yahoo-finance',
    valueProviderB: '2026-07-18',
    severity: 'medium',
    explanation: 'NGX local feed reports corporate dividend action execution on July 15, whereas Yahoo Finance reports July 18 due to GMT timezone discrepancy.',
    resolved: false
  },
  {
    id: 'cf-102',
    ticker: 'MTNN',
    fieldName: 'peRatio',
    providerA: 'fmp-api',
    valueProviderA: 14.2,
    providerB: 'alpha-vantage',
    valueProviderB: 15.8,
    severity: 'low',
    explanation: 'FMP calculated PE using trailing twelve months (TTM) net income including non-operating items, whereas Alpha Vantage normalized operating income.',
    resolved: false
  },
  {
    id: 'cf-103',
    ticker: 'SEPLAT',
    fieldName: 'shariahCompliant',
    providerA: 'polygon-api',
    valueProviderA: 'true',
    providerB: 'manual-entry',
    valueProviderB: 'false',
    severity: 'high',
    explanation: 'Polygon compliance auto-filter passed SEPLAT due to an outdated cash-to-asset denominator ratio, while local manual Shariah audit reported debt ratio exceeding 33% limits.',
    resolved: false
  },
  {
    id: 'cf-104',
    ticker: 'AIRTELAFRI',
    fieldName: 'price',
    providerA: 'ngx-feed',
    valueProviderA: 2200.00,
    providerB: 'yahoo-finance',
    valueProviderB: 2215.50,
    severity: 'medium',
    explanation: 'NGX final board closure registered ₦2,200.00, while Yahoo Finance late ticker feedback fetched delayed OTC transaction rate at ₦2,215.50.',
    resolved: true,
    resolvedValue: 2200.00,
    resolvedBy: 'auto-algorithm',
    resolvedAt: '2026-07-05T11:45:00-07:00'
  }
];

export const INITIAL_DATA_QUALITY: Record<string, DataQuality> = {
  DANGCEM: {
    source: 'ngx-feed',
    freshnessMinutes: 12,
    completenessScore: 98,
    reliabilityScore: 95,
    lastUpdated: '2026-07-05T13:44:00-07:00',
    validationStatus: 'VALID',
    syncStatus: 'SYNCED',
    confidenceScore: 97,
    validationMessages: []
  },
  MTNN: {
    source: 'ngx-feed',
    freshnessMinutes: 12,
    completenessScore: 95,
    reliabilityScore: 95,
    lastUpdated: '2026-07-05T13:44:00-07:00',
    validationStatus: 'VALID',
    syncStatus: 'SYNCED',
    confidenceScore: 95,
    validationMessages: []
  },
  SEPLAT: {
    source: 'polygon-api',
    freshnessMinutes: 34,
    completenessScore: 90,
    reliabilityScore: 85,
    lastUpdated: '2026-07-05T13:22:00-07:00',
    validationStatus: 'WARNING',
    syncStatus: 'OUT_OF_SYNC',
    confidenceScore: 82,
    validationMessages: ['Shariah audit conflict flagged. Manual intervention required.']
  },
  GTCO: {
    source: 'ngx-feed',
    freshnessMinutes: 15,
    completenessScore: 100,
    reliabilityScore: 95,
    lastUpdated: '2026-07-05T13:41:00-07:00',
    validationStatus: 'VALID',
    syncStatus: 'SYNCED',
    confidenceScore: 98,
    validationMessages: []
  },
  ZENITHBANK: {
    source: 'ngx-feed',
    freshnessMinutes: 16,
    completenessScore: 100,
    reliabilityScore: 95,
    lastUpdated: '2026-07-05T13:40:00-07:00',
    validationStatus: 'VALID',
    syncStatus: 'SYNCED',
    confidenceScore: 98,
    validationMessages: []
  },
  ACCESSCORP: {
    source: 'yahoo-finance',
    freshnessMinutes: 42,
    completenessScore: 85,
    reliabilityScore: 80,
    lastUpdated: '2026-07-05T13:14:00-07:00',
    validationStatus: 'WARNING',
    syncStatus: 'SYNCED',
    confidenceScore: 81,
    validationMessages: ['Volume mismatch detected between regional secondary markets and main desk.']
  }
};

// Raw raw data samples simulating proprietary provider feeds
export const RAW_PROVIDER_DATA = {
  ngx: {
    DANGCEM: {
      SYMBOL: 'DANGCEM',
      CLOSE_PRC: '250.50',
      CHG_VAL: '+4.50',
      CHG_PCT: '1.83%',
      TOT_VOL: '1540000',
      LST_UPD_TM: '05-Jul-2026 16:30:00',
      CRNCY: 'NGN'
    }
  },
  fmp: {
    DANGCEM: {
      symbol: 'DANGCEM.LG',
      price: 250.50,
      changesPercentage: 1.83,
      change: 4.50,
      volume: 1540000,
      eps: 18.4,
      pe: 13.6,
      marketCap: 4268000000000,
      sector: 'Industrials',
      industry: 'Building Materials'
    }
  },
  yahoo: {
    DANGCEM: {
      ticker: 'DANGCEM.LG',
      quote: {
        regularMarketPrice: 250.55,
        regularMarketChange: 4.55,
        regularMarketChangePercent: 1.85,
        regularMarketVolume: 1540200
      },
      meta: {
        currency: 'NGN',
        timezone: 'WAT'
      }
    }
  }
};
