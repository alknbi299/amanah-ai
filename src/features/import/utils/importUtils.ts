/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImportRecord, CsvColumnMapping, ImportReport } from '../types';

/**
 * Parses raw CSV content into records using standard headers mapping
 */
export function parseCSV(
  csvText: string, 
  mapping: CsvColumnMapping
): Array<{
  stockId: string;
  units: number;
  averageCost: number;
  transactionDate: string;
}> {
  if (!csvText || !csvText.trim()) return [];

  const lines = csvText.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  if (lines.length < 2) return [];

  // Parse header
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  
  // Find column indices
  const stockIndex = headers.indexOf(mapping.stockId.toLowerCase());
  const unitsIndex = headers.indexOf(mapping.units.toLowerCase());
  const costIndex = headers.indexOf(mapping.averageCost.toLowerCase());
  const dateIndex = headers.indexOf(mapping.transactionDate.toLowerCase());

  const results: Array<{
    stockId: string;
    units: number;
    averageCost: number;
    transactionDate: string;
  }> = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.trim());
    if (cols.length < headers.length) continue;

    const stockId = stockIndex !== -1 ? cols[stockIndex] || '' : '';
    const unitsStr = unitsIndex !== -1 ? cols[unitsIndex] || '0' : '0';
    const costStr = costIndex !== -1 ? cols[costIndex] || '0' : '0';
    const dateStr = dateIndex !== -1 ? cols[dateIndex] || '' : '';

    const units = parseFloat(unitsStr) || 0;
    const averageCost = parseFloat(costStr) || 0;

    results.push({
      stockId: stockId.toUpperCase(),
      units,
      averageCost,
      transactionDate: dateStr
    });
  }

  return results;
}

/**
 * Validates a portfolio holding input record
 */
export function validateHolding(record: Partial<ImportRecord>): string[] {
  const errors: string[] = [];
  
  if (!record.stockId || !record.stockId.trim() || record.stockId.includes('?')) {
    errors.push('Company Ticker is required and must be resolved');
  }

  if (record.units === undefined || record.units <= 0) {
    errors.push('Units quantity must be a positive number greater than zero');
  }

  if (record.averageCost === undefined || record.averageCost <= 0) {
    errors.push('Average cost price must be a positive number greater than zero');
  }

  return errors;
}

/**
 * Validates transaction level records
 */
export function validateTransaction(record: Partial<ImportRecord>): string[] {
  const errors = validateHolding(record);

  if (!record.transactionDate || record.transactionDate === 'INVALID_DATE') {
    errors.push('A valid transaction date is required (YYYY-MM-DD)');
  } else {
    // Basic date validation check
    const dateParsed = Date.parse(record.transactionDate);
    if (isNaN(dateParsed)) {
      errors.push('Transaction date format unrecognized, please specify YYYY-MM-DD');
    }
  }

  return errors;
}

/**
 * Calculates confidence score based on individual record scores
 */
export function calculateImportConfidence(records: ImportRecord[]): number {
  if (records.length === 0) return 100;
  const total = records.reduce((sum, r) => sum + (r.confidenceScore || 100), 0);
  return Math.round(total / records.length);
}

/**
 * Detects duplicates in the system database
 */
export function detectDuplicates(
  record: ImportRecord,
  existingHoldings: any[],
  existingTransactions: any[]
): { isDuplicate: boolean; type?: 'holding' | 'transaction' | 'import_conflict'; message?: string } {
  // Check if ticker already exists as holding
  const hasHolding = existingHoldings.some(h => h.stockTicker === record.stockId || h.ticker === record.stockId);
  
  // Check if exact transaction exists
  const exactTx = existingTransactions.some(t => {
    const txTicker = t.stockTicker || t.ticker || '';
    return txTicker === record.stockId && 
           parseFloat(t.quantity || t.units || 0) === record.units && 
           parseFloat(t.price || t.averageCost || 0) === record.averageCost &&
           t.date === record.transactionDate;
  });

  if (exactTx) {
    return {
      isDuplicate: true,
      type: 'transaction',
      message: `Exact match detected for ${record.stockId} transaction of ${record.units} units at ₦${record.averageCost.toLocaleString()} on ${record.transactionDate}.`
    };
  }

  if (hasHolding) {
    return {
      isDuplicate: true,
      type: 'holding',
      message: `Holding for ${record.stockId} already exists in your active portfolio allocation.`
    };
  }

  return { isDuplicate: false };
}

/**
 * Dynamically maps columns based on column headers mapping
 */
export function mapColumns(rawRow: Record<string, string>, mapping: CsvColumnMapping): Partial<ImportRecord> {
  const stockId = rawRow[mapping.stockId] || '';
  const units = parseFloat(rawRow[mapping.units]) || 0;
  const averageCost = parseFloat(rawRow[mapping.averageCost]) || 0;
  const transactionDate = rawRow[mapping.transactionDate] || '';

  return {
    stockId: stockId.toUpperCase(),
    units,
    averageCost,
    transactionDate
  };
}

/**
 * Generates structured performance metrics on confirmation
 */
export function generateImportReport(records: ImportRecord[]): ImportReport {
  const successfulCount = records.filter(r => r.status === 'valid').length;
  const failedCount = records.filter(r => r.status === 'error').length;
  const warningsCount = records.filter(r => r.status === 'warning').length;
  const duplicatesCount = records.filter(r => r.isDuplicate).length;
  
  const totalEstimatedValue = records
    .filter(r => r.status !== 'error')
    .reduce((sum, r) => sum + (r.units * r.averageCost), 0);

  return {
    id: `rpt-${Math.random().toString(36).substr(2, 9)}`,
    importDate: new Date().toISOString(),
    successfulCount,
    failedCount,
    warningsCount,
    duplicatesCount,
    correctionsMade: failedCount + warningsCount, // dynamic estimation
    totalEstimatedValue,
    portfolioDeltaPercent: 1.5 // Mock estimate
  };
}
