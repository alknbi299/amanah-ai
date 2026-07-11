/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ImportMethod = 'manual' | 'csv' | 'excel' | 'image' | 'pdf' | 'copy_paste' | 'broker';

export interface ImportRecord {
  id: string;
  stockId: string; // e.g. "DANGCEM" or "MTNN"
  stockTicker?: string;
  units: number;
  averageCost: number; // Purchase price
  transactionDate: string; // ISO string
  confidenceScore: number; // 0 to 100 for OCR or parsed values
  status: 'valid' | 'warning' | 'error';
  validationErrors: string[];
  isDuplicate: boolean;
  duplicateType?: 'holding' | 'transaction' | 'import_conflict';
}

export interface CsvColumnMapping {
  stockId: string;       // e.g. "Company", "Ticker", "Symbol"
  units: string;         // e.g. "Units", "Qty", "Shares", "Quantity"
  averageCost: string;   // e.g. "Average Cost", "Avg Price", "Purchase Price"
  transactionDate: string; // e.g. "Date", "Transaction Date", "Trade Date"
}

export interface ImportHistoryItem {
  id: string;
  importDate: string;
  method: ImportMethod;
  recordsCount: number;
  warningsCount: number;
  errorsCount: number;
  durationMs: number;
  status: 'completed' | 'completed_with_warnings' | 'failed';
  importedBy: string;
  summary: string;
}

export interface ImportReport {
  id: string;
  importDate: string;
  successfulCount: number;
  failedCount: number;
  warningsCount: number;
  duplicatesCount: number;
  correctionsMade: number;
  totalEstimatedValue: number;
  portfolioDeltaPercent: number;
}
