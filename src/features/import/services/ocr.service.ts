/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImportRecord } from '../types';
import { MOCK_OCR_RESULTS } from '../mock/mockData';

export interface OcrService {
  processImage: (fileName: string, fileDataUrl: string) => Promise<{
    records: ImportRecord[];
    confidence: number;
    rawTextPreview: string;
  }>;
}

export const ocrService: OcrService = {
  processImage: async (fileName: string, fileDataUrl: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Fallback if the filename is not matched exactly in mock records
    const matchedRecords = MOCK_OCR_RESULTS[fileName] || [
      {
        id: `ocr-gen-${Math.random().toString(36).substr(2, 9)}`,
        stockId: 'DANGCEM',
        stockTicker: 'DANGCEM',
        units: 250,
        averageCost: 1015.00,
        transactionDate: '2026-06-10',
        confidenceScore: 95,
        status: 'valid' as const,
        validationErrors: [],
        isDuplicate: false
      },
      {
        id: `ocr-gen-${Math.random().toString(36).substr(2, 9)}`,
        stockId: 'JAIZBANK',
        stockTicker: 'JAIZBANK',
        units: 1500,
        averageCost: 8.90,
        transactionDate: '2026-06-12',
        confidenceScore: 78,
        status: 'warning' as const,
        validationErrors: ['Uncertain average cost scan'],
        isDuplicate: false
      }
    ];

    const overallConfidence = Math.round(
      matchedRecords.reduce((sum, r) => sum + r.confidenceScore, 0) / matchedRecords.length
    );

    const rawTextPreview = `
====== SECURE INTEGRATION PLATFORM OCR SCAN ======
DATE: 2026-06-25
CLIENT NODE: SOVEREIGN ACCOUNT
DANGOTE CEMENT PLC (DANGCEM) --- UNITS: 150 @ 1020.00 NGN
MTN NIGERIA (MTNN) --- UNITS: 50 @ 795.00 NGN
TRANSACTION STATUS: CLEARED
=================================================
    `.trim();

    return {
      records: matchedRecords,
      confidence: overallConfidence,
      rawTextPreview
    };
  }
};
