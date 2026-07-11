/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { 
  ProviderHealth, 
  SyncLog, 
  DataConflict, 
  DataQuality, 
  OfflineQueueItem, 
  RetryQueueItem
} from '../types';
import { 
  INITIAL_PROVIDERS, 
  INITIAL_SYNC_LOGS, 
  INITIAL_CONFLICTS, 
  INITIAL_DATA_QUALITY 
} from '../mock/data-platform.mock';

interface DataPlatformState {
  providers: ProviderHealth[];
  syncLogs: SyncLog[];
  conflicts: DataConflict[];
  dataQuality: Record<string, DataQuality>;
  offlineQueue: OfflineQueueItem[];
  retryQueue: RetryQueueItem[];
  isOnline: boolean;
  activeProviderMapping: Record<string, string>; // Maps data type to active provider ID

  // Actions
  triggerSync: (providerId: string, type: 'initial' | 'incremental' | 'manual') => Promise<void>;
  addOfflineQueueItem: (action: OfflineQueueItem['action'], payload: any) => void;
  syncOfflineQueue: () => Promise<void>;
  clearOfflineQueue: () => void;
  resolveConflict: (conflictId: string, resolvedValue: string | number, method: 'manual' | 'auto-algorithm') => void;
  toggleOnlineState: () => void;
  updateProviderHealth: (providerId: string, updates: Partial<ProviderHealth>) => void;
  changeActiveProvider: (dataType: string, providerId: string) => void;
  importCSVFile: (fileName: string, content: string) => { success: boolean; result: any };
  addRetryItem: (item: Omit<RetryQueueItem, 'id'>) => void;
  processRetryQueue: () => Promise<void>;
  clearRetryQueue: () => void;
  addConflict: (conflict: Omit<DataConflict, 'id'>) => void;
  recalculateAllQuality: () => void;
}

export const useDataPlatformStore = create<DataPlatformState>((set, get) => ({
  providers: INITIAL_PROVIDERS,
  syncLogs: INITIAL_SYNC_LOGS,
  conflicts: INITIAL_CONFLICTS,
  dataQuality: INITIAL_DATA_QUALITY,
  offlineQueue: [],
  retryQueue: [],
  isOnline: true,
  activeProviderMapping: {
    prices: 'ngx-feed',
    fundamentals: 'fmp-api',
    financials: 'fmp-api',
    dividends: 'ngx-feed',
    corporateActions: 'ngx-feed',
    news: 'polygon-api',
    history: 'yahoo-finance',
    watchlists: 'manual-entry',
    transactions: 'manual-entry',
  },

  triggerSync: async (providerId, type) => {
    const start = Date.now();
    
    // Set provider status to syncing
    get().updateProviderHealth(providerId, { status: 'syncing' });

    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 800));

    const isOnline = get().isOnline;
    if (!isOnline) {
      // Log failure in sync logs
      const errorLog: SyncLog = {
        id: `sl-failed-${Date.now()}`,
        providerId,
        type,
        status: 'failed',
        timestamp: new Date().toISOString(),
        durationMs: Date.now() - start,
        recordsCount: 0,
        errorMessage: 'System Offline: Connection interrupted.'
      };

      get().updateProviderHealth(providerId, {
        status: 'offline',
        lastFailedSync: new Date().toISOString(),
        errorMessage: 'Network connection unavailable.'
      });

      set(state => ({
        syncLogs: [errorLog, ...state.syncLogs]
      }));
      return;
    }

    // Simulate occasional random API flakiness (e.g., alpha-vantage rate limits)
    const isFlaky = providerId === 'alpha-vantage' && Math.random() > 0.4;
    
    if (isFlaky) {
      const errorLog: SyncLog = {
        id: `sl-failed-${Date.now()}`,
        providerId,
        type,
        status: 'failed',
        timestamp: new Date().toISOString(),
        durationMs: Date.now() - start,
        recordsCount: 0,
        errorMessage: 'Rate limit exceeded (HTTP 429).'
      };

      get().updateProviderHealth(providerId, {
        status: 'degraded',
        lastFailedSync: new Date().toISOString(),
        errorMessage: 'Rate limit hit (Code: 429). Throttling active.'
      });

      // Add to retry queue!
      get().addRetryItem({
        providerId,
        action: 'FETCH_MARKET_PRICES',
        params: { tickers: ['DANGCEM', 'MTNN'] },
        retryCount: 0,
        maxRetries: 3,
        nextRetryAt: new Date(Date.now() + 30000).toISOString(),
        errorMessage: 'Rate limit hit (Code: 429)'
      });

      set(state => ({
        syncLogs: [errorLog, ...state.syncLogs]
      }));
      return;
    }

    // Success sync simulation
    const updatedCount = Math.floor(Math.random() * 200) + 20;
    const successLog: SyncLog = {
      id: `sl-success-${Date.now()}`,
      providerId,
      type,
      status: 'success',
      timestamp: new Date().toISOString(),
      durationMs: Date.now() - start,
      recordsCount: updatedCount
    };

    get().updateProviderHealth(providerId, {
      status: 'online',
      lastSuccessfulSync: new Date().toISOString(),
      recordsUpdatedCount: get().providers.find(p => p.id === providerId)!.recordsUpdatedCount + updatedCount,
      errorMessage: null,
      validationErrorsCount: Math.max(0, get().providers.find(p => p.id === providerId)!.validationErrorsCount + (Math.random() > 0.85 ? 1 : -1))
    });

    set(state => ({
      syncLogs: [successLog, ...state.syncLogs]
    }));

    // Trigger local quality recalculations
    get().recalculateAllQuality();
  },

  addOfflineQueueItem: (action, payload) => {
    const newItem: OfflineQueueItem = {
      id: `off-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      action,
      payload,
      timestamp: new Date().toISOString()
    };
    set(state => ({
      offlineQueue: [...state.offlineQueue, newItem]
    }));
  },

  syncOfflineQueue: async () => {
    if (!get().isOnline) return;
    const queue = get().offlineQueue;
    if (queue.length === 0) return;

    // Simulate processing delays
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Clear queue on success
    set({ offlineQueue: [] });

    // Post mock logs
    const manualSyncLog: SyncLog = {
      id: `sl-offline-${Date.now()}`,
      providerId: 'manual-entry',
      type: 'manual',
      status: 'success',
      timestamp: new Date().toISOString(),
      durationMs: 420,
      recordsCount: queue.length
    };

    set(state => ({
      syncLogs: [manualSyncLog, ...state.syncLogs]
    }));
  },

  clearOfflineQueue: () => {
    set({ offlineQueue: [] });
  },

  resolveConflict: (conflictId, resolvedValue, method) => {
    set(state => ({
      conflicts: state.conflicts.map(c => 
        c.id === conflictId 
          ? { 
              ...c, 
              resolved: true, 
              resolvedValue, 
              resolvedBy: method, 
              resolvedAt: new Date().toISOString() 
            } 
          : c
      )
    }));
  },

  toggleOnlineState: () => {
    const targetState = !get().isOnline;
    set({ isOnline: targetState });

    // Update statuses
    set(state => ({
      providers: state.providers.map(p => {
        if (!targetState) {
          return { ...p, status: p.id === 'manual-entry' ? 'online' : 'offline' };
        } else {
          return { ...p, status: p.id === 'alpha-vantage' ? 'degraded' : 'online' };
        }
      })
    }));

    // If turned online, auto trigger queue sync
    if (targetState) {
      get().syncOfflineQueue();
      get().processRetryQueue();
    }
  },

  updateProviderHealth: (providerId, updates) => {
    set(state => ({
      providers: state.providers.map(p => 
        p.id === providerId ? { ...p, ...updates } : p
      )
    }));
  },

  changeActiveProvider: (dataType, providerId) => {
    set(state => ({
      activeProviderMapping: {
        ...state.activeProviderMapping,
        [dataType]: providerId
      }
    }));
    get().recalculateAllQuality();
  },

  importCSVFile: (fileName, content) => {
    // Basic lines parser
    const lines = content.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length <= 1) {
      return {
        success: false,
        result: {
          fileName,
          successCount: 0,
          failureCount: 1,
          errors: [{ row: 1, column: 'Header', message: 'CSV File appears to be empty or missing data rows.' }],
          importedTickers: []
        }
      };
    }

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    const required = ['ticker', 'type', 'shares', 'price'];
    const missing = required.filter(r => !headers.includes(r));

    if (missing.length > 0) {
      return {
        success: false,
        result: {
          fileName,
          successCount: 0,
          failureCount: 1,
          errors: [{ row: 1, column: 'Headers', message: `Missing required column headers: ${missing.join(', ')}` }],
          importedTickers: []
        }
      };
    }

    const importedTickers: string[] = [];
    let successCount = 0;
    let failureCount = 0;
    const errors: { row: number; column: string; message: string }[] = [];

    // Skip header line
    for (let i = 1; i < lines.length; i++) {
      const rowNum = i + 1;
      const values = lines[i].split(',').map(v => v.trim());
      
      if (values.length !== headers.length) {
        failureCount++;
        errors.push({ row: rowNum, column: 'Row', message: 'Row column length mismatch compared to header.' });
        continue;
      }

      // Map values
      const ticker = values[headers.indexOf('ticker')].toUpperCase();
      const type = values[headers.indexOf('type')].toUpperCase();
      const sharesStr = values[headers.indexOf('shares')];
      const priceStr = values[headers.indexOf('price')];

      const shares = parseInt(sharesStr, 10);
      const price = parseFloat(priceStr);

      if (!ticker || (type !== 'BUY' && type !== 'SELL') || isNaN(shares) || isNaN(price)) {
        failureCount++;
        errors.push({ row: rowNum, column: 'Validation', message: `Invalid field content: ${ticker}, ${type}, ${sharesStr}, ${priceStr}` });
        continue;
      }

      successCount++;
      if (!importedTickers.includes(ticker)) {
        importedTickers.push(ticker);
      }

      // Simulate writing transactions to the data-platform manually
      const mockTx: OfflineQueueItem = {
        id: `imported-${Date.now()}-${i}`,
        action: 'CREATE_TRANSACTION',
        payload: { ticker, type, shares, price, timestamp: new Date().toISOString(), value: shares * price },
        timestamp: new Date().toISOString()
      };

      // Add to offline queue to show active imports processing
      set(state => ({
        offlineQueue: [...state.offlineQueue, mockTx]
      }));
    }

    // Update CSV importer stats
    get().updateProviderHealth('csv-importer', {
      lastSuccessfulSync: new Date().toISOString(),
      recordsUpdatedCount: get().providers.find(p => p.id === 'csv-importer')!.recordsUpdatedCount + successCount,
      validationErrorsCount: get().providers.find(p => p.id === 'csv-importer')!.validationErrorsCount + failureCount
    });

    // Auto-sync the queue after imports when online
    if (get().isOnline) {
      get().syncOfflineQueue();
    }

    return {
      success: true,
      result: {
        fileName,
        successCount,
        failureCount,
        errors,
        importedTickers
      }
    };
  },

  addRetryItem: (item) => {
    const newItem: RetryQueueItem = {
      ...item,
      id: `retry-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`
    };
    set(state => ({
      retryQueue: [...state.retryQueue, newItem]
    }));
  },

  processRetryQueue: async () => {
    const retryItems = get().retryQueue;
    if (retryItems.length === 0 || !get().isOnline) return;

    await new Promise(resolve => setTimeout(resolve, 800));

    // Simulate successful recovery of rate-limited calls
    set(state => ({
      retryQueue: [],
      providers: state.providers.map(p => 
        p.id === 'alpha-vantage' ? { ...p, status: 'online', errorMessage: null } : p
      )
    }));
  },

  clearRetryQueue: () => {
    set({ retryQueue: [] });
  },

  addConflict: (conflict) => {
    const newConflict: DataConflict = {
      ...conflict,
      id: `cf-${Date.now()}`
    };
    set(state => ({
      conflicts: [newConflict, ...state.conflicts]
    }));
  },

  recalculateAllQuality: () => {
    const activeMapping = get().activeProviderMapping;
    const currentQuality = { ...get().dataQuality };

    // Shift quality metrics slightly depending on active mapping selections
    Object.keys(currentQuality).forEach(ticker => {
      const activePriceProvider = activeMapping.prices;
      const activeFundProvider = activeMapping.fundamentals;

      let baseScore = 95;
      let compl = 98;
      let rel = 96;
      let messages: string[] = [];

      // Slower or less reliable provider effects:
      if (activePriceProvider === 'yahoo-finance') {
        baseScore -= 5;
        rel -= 5;
        messages.push('Price source Yahoo Finance features delayed OTC indexing.');
      } else if (activePriceProvider === 'alpha-vantage') {
        baseScore -= 10;
        rel -= 12;
        messages.push('Alpha Vantage rates gateway has elevated response lag.');
      }

      if (activeFundProvider === 'alpha-vantage') {
        baseScore -= 8;
        compl -= 10;
        messages.push('Fundamentals missing granular local shariah audit ratios.');
      }

      currentQuality[ticker] = {
        ...currentQuality[ticker],
        completenessScore: compl,
        reliabilityScore: rel,
        confidenceScore: Math.floor((compl + rel + (100 - currentQuality[ticker].freshnessMinutes * 0.1)) / 3),
        validationStatus: baseScore > 90 ? 'VALID' : baseScore > 80 ? 'WARNING' : 'INVALID',
        validationMessages: messages
      };
    });

    set({ dataQuality: currentQuality });
  }
}));
