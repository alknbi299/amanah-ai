/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImportRecord, CsvColumnMapping } from '../types';
import { parseCSV } from '../utils/importUtils';

export interface CsvService {
  detectHeaders: (csvText: string) => string[];
  suggestMapping: (headers: string[]) => CsvColumnMapping;
  parseToRecords: (csvText: string, mapping: CsvColumnMapping) => Promise<ImportRecord[]>;
}

export const csvService: CsvService = {
  detectHeaders: (csvText: string) => {
    if (!csvText || !csvText.trim()) return [];
    const firstLine = csvText.split('\n')[0];
    return firstLine.split(',').map(h => h.trim());
  },

  suggestMapping: (headers: string[]) => {
    const lowerHeaders = headers.map(h => h.toLowerCase());
    
    // Fuzzy search column headers
    const findMatch = (candidates: string[], defaultFallback: string) => {
      for (const cand of candidates) {
        const index = lowerHeaders.findIndex(h => h.includes(cand));
        if (index !== -1) return headers[index];
      }
      return defaultFallback;
    };

    return {
      stockId: findMatch(['symbol', 'ticker', 'code', 'stock', 'company'], headers[0] || 'Symbol'),
      units: findMatch(['units', 'qty', 'shares', 'quantity', 'count'], headers[1] || 'Shares'),
      averageCost: findMatch(['cost', 'price', 'average', 'avg', 'rate'], headers[2] || 'Average Cost'),
      transactionDate: findMatch(['date', 'trade', 'transaction', 'purchase'], headers[3] || 'Purchase Date')
    };
  },

  parseToRecords: async (csvText: string, mapping: CsvColumnMapping) => {
    // Simulate minor processing delay
    await new Promise(resolve => setTimeout(resolve, 600));

    const rawParsed = parseCSV(csvText, mapping);
    return rawParsed.map((raw, idx) => ({
      id: `csv-row-${idx}-${Math.random().toString(36).substr(2, 4)}`,
      stockId: raw.stockId,
      stockTicker: raw.stockId,
      units: raw.units,
      averageCost: raw.averageCost,
      transactionDate: raw.transactionDate,
      confidenceScore: 100, // CSV values are 100% precise in parse resolution
      status: 'valid',
      validationErrors: [],
      isDuplicate: false
    }));
  }
};
