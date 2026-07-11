/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImportRecord } from '../types';

export interface PreviewSummary {
  totalEstimatedValue: number;
  validCount: number;
  warningCount: number;
  errorCount: number;
  duplicateCount: number;
  confidenceAverage: number;
}

export interface PreviewService {
  getSummary: (records: ImportRecord[]) => PreviewSummary;
}

export const previewService: PreviewService = {
  getSummary: (records: ImportRecord[]) => {
    const totalEstimatedValue = records
      .filter(r => r.status !== 'error')
      .reduce((sum, r) => sum + (r.units * r.averageCost), 0);

    const validCount = records.filter(r => r.status === 'valid').length;
    const warningCount = records.filter(r => r.status === 'warning').length;
    const errorCount = records.filter(r => r.status === 'error').length;
    const duplicateCount = records.filter(r => r.isDuplicate).length;

    const confidenceAverage = records.length > 0 
      ? Math.round(records.reduce((sum, r) => sum + r.confidenceScore, 0) / records.length)
      : 100;

    return {
      totalEstimatedValue,
      validCount,
      warningCount,
      errorCount,
      duplicateCount,
      confidenceAverage
    };
  }
};
