/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImportRecord, ImportHistoryItem, ImportReport } from '../types';
import { generateImportReport } from '../utils/importUtils';
import { historyService } from './history.service';

export interface ImportService {
  executeImport: (
    records: ImportRecord[], 
    method: string, 
    portfolioStore: { addTransaction: (tx: any) => void }
  ) => Promise<ImportReport>;
}

export const importService: ImportService = {
  executeImport: async (records, method, portfolioStore) => {
    // Start timing
    const startTime = Date.now();
    
    // Simulate server side persistence/processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Only import records that are valid or warning (exclude error state ones)
    const recordsToImport = records.filter(r => r.status !== 'error');
    
    // Call the portfolio store to append the imported transaction ledger entries
    recordsToImport.forEach(record => {
      portfolioStore.addTransaction({
        date: record.transactionDate || new Date().toISOString().slice(0, 10),
        stockTicker: record.stockId,
        type: 'BUY',
        price: record.averageCost,
        quantity: record.units,
        fees: 0,
        notes: `Imported via Sovereign Portfolio Import System (${record.id})`
      });
    });

    const durationMs = Date.now() - startTime;
    const historyId = `imp-hist-${Math.random().toString(36).substr(2, 9)}`;
    const report = generateImportReport(records);
    
    // Correct IDs
    report.id = `rpt-${historyId}`;
    
    const historyItem: ImportHistoryItem = {
      id: historyId,
      importDate: new Date().toISOString(),
      method: method as any,
      recordsCount: recordsToImport.length,
      warningsCount: records.filter(r => r.status === 'warning').length,
      errorsCount: records.filter(r => r.status === 'error').length,
      durationMs,
      status: records.some(r => r.status === 'error') 
        ? 'completed_with_warnings' 
        : 'completed',
      importedBy: 'Akanbi Aziz',
      summary: `Successful import of ${recordsToImport.length} holdings via ${method.toUpperCase()}`
    };

    // Save to history storage
    historyService.addHistoryItem(historyItem);
    historyService.addReport(historyId, report);

    return report;
  }
};
