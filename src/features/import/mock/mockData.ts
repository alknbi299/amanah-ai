/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImportRecord, ImportHistoryItem, ImportReport } from '../types';

export const MOCK_OCR_RESULTS: Record<string, ImportRecord[]> = {
  'dangote_invoice.jpg': [
    {
      id: 'ocr-dang-1',
      stockId: 'DANGCEM',
      stockTicker: 'DANGCEM',
      units: 150,
      averageCost: 1020.00,
      transactionDate: '2026-06-15',
      confidenceScore: 98,
      status: 'valid',
      validationErrors: [],
      isDuplicate: false
    },
    {
      id: 'ocr-dang-2',
      stockId: 'MTNN',
      stockTicker: 'MTNN',
      units: 50,
      averageCost: 795.00,
      transactionDate: '2026-06-20',
      confidenceScore: 92,
      status: 'valid',
      validationErrors: [],
      isDuplicate: false
    }
  ],
  'uncertain_statement.png': [
    {
      id: 'ocr-unc-1',
      stockId: 'BUA???',
      stockTicker: 'BUA???',
      units: 100,
      averageCost: 0, // Highlight for review
      transactionDate: '2026-05-10',
      confidenceScore: 45, // Low confidence
      status: 'error',
      validationErrors: ['Average Cost must be greater than zero', 'Ticker "BUA???" is unrecognized in market engine'],
      isDuplicate: false
    },
    {
      id: 'ocr-unc-2',
      stockId: 'JAIZBANK',
      stockTicker: 'JAIZBANK',
      units: 500,
      averageCost: 8.90,
      transactionDate: 'INVALID_DATE', // Highlight for review
      confidenceScore: 68,
      status: 'warning',
      validationErrors: ['Date format unrecognized, using current date fallback'],
      isDuplicate: false
    }
  ]
};

export const MOCK_CSV_SAMPLES = [
  "Symbol,Shares,Average Cost,Purchase Date\nDANGCEM,120,1015.00,2026-04-10\nMTNN,100,810.00,2026-05-15\nJAIZBANK,3000,9.10,2026-06-01",
  "Company,Units,Price Paid,Trade Date\nBUAFOODS,50,915.00,2026-03-20\nNASCON,150,192.50,2026-04-22"
];

export const INITIAL_IMPORT_HISTORY: ImportHistoryItem[] = [
  {
    id: 'imp-hist-001',
    importDate: '2026-06-12T14:30:00Z',
    method: 'csv',
    recordsCount: 4,
    warningsCount: 1,
    errorsCount: 0,
    durationMs: 420,
    status: 'completed_with_warnings',
    importedBy: 'Akanbi Aziz',
    summary: 'Sovereign CSV bulk portfolio integration'
  },
  {
    id: 'imp-hist-002',
    importDate: '2026-05-20T09:15:00Z',
    method: 'manual',
    recordsCount: 2,
    warningsCount: 0,
    errorsCount: 0,
    durationMs: 150,
    status: 'completed',
    importedBy: 'Akanbi Aziz',
    summary: 'Manual single-holding premium injection'
  }
];

export const MOCK_IMPORT_REPORTS: Record<string, ImportReport> = {
  'imp-hist-001': {
    id: 'rpt-001',
    importDate: '2026-06-12T14:30:00Z',
    successfulCount: 3,
    failedCount: 1,
    warningsCount: 1,
    duplicatesCount: 1,
    correctionsMade: 1,
    totalEstimatedValue: 185000,
    portfolioDeltaPercent: 4.8
  }
};
