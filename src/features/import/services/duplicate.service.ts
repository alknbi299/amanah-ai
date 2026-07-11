/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImportRecord } from '../types';
import { detectDuplicates } from '../utils/importUtils';

export interface DuplicateService {
  enrichDuplicateStatus: (
    records: ImportRecord[], 
    existingHoldings: any[], 
    existingTransactions: any[]
  ) => ImportRecord[];
}

export const duplicateService: DuplicateService = {
  enrichDuplicateStatus: (records: ImportRecord[], existingHoldings: any[], existingTransactions: any[]) => {
    return records.map(record => {
      const duplicateCheck = detectDuplicates(record, existingHoldings, existingTransactions);
      
      return {
        ...record,
        isDuplicate: duplicateCheck.isDuplicate,
        duplicateType: duplicateCheck.type,
        validationErrors: duplicateCheck.isDuplicate && duplicateCheck.message 
          ? [...(record.validationErrors || []), `Potential conflict: ${duplicateCheck.message}`]
          : record.validationErrors
      };
    });
  }
};
