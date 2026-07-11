/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImportRecord } from '../types';
import { validateTransaction } from '../utils/importUtils';

export interface ValidationService {
  validateRecords: (records: ImportRecord[]) => ImportRecord[];
}

export const validationService: ValidationService = {
  validateRecords: (records: ImportRecord[]) => {
    return records.map(record => {
      const errors = validateTransaction(record);
      
      // Additional semantic validation (e.g. unknown symbols, extremely low values)
      const warnings: string[] = [];
      if (record.stockId && record.stockId.length > 10) {
        warnings.push('Ticker symbol has unusual length, verify accuracy');
      }
      
      let status: 'valid' | 'warning' | 'error' = 'valid';
      if (errors.length > 0) {
        status = 'error';
      } else if (warnings.length > 0 || record.confidenceScore < 80) {
        status = 'warning';
      }

      return {
        ...record,
        status,
        validationErrors: [...errors, ...warnings]
      };
    });
  }
};
