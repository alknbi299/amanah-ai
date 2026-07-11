/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { detectConflict } from '../utils';
import { useDataPlatformStore } from '../store/data-platform.store';

export class ConflictService {
  /**
   * Scans two data packages for a given ticker and reports conflicts to the store.
   */
  detectAndRegisterDiscrepancies(
    ticker: string,
    providerA: string,
    recordA: Record<string, any>,
    providerB: string,
    recordB: Record<string, any>
  ): void {
    const store = useDataPlatformStore.getState();
    
    // Inspect common keys
    const commonKeys = Object.keys(recordA).filter(key => Object.prototype.hasOwnProperty.call(recordB, key));

    commonKeys.forEach(fieldName => {
      const valueA = recordA[fieldName];
      const valueB = recordB[fieldName];

      // Check if there is already a logged conflict for this ticker and field
      const existing = store.conflicts.find(
        c => c.ticker === ticker && c.fieldName === fieldName && !c.resolved
      );

      if (existing) return; // Discrepancy is already logged and active

      const conflict = detectConflict(ticker, fieldName, providerA, valueA, providerB, valueB);
      
      if (conflict) {
        store.addConflict(conflict);
      }
    });
  }

  /**
   * Resolves an open conflict with a definitive selected value
   */
  resolveOpenConflict(conflictId: string, value: string | number, mode: 'manual' | 'auto-algorithm' = 'manual'): void {
    const store = useDataPlatformStore.getState();
    store.resolveConflict(conflictId, value, mode);
  }
}

export const conflictService = new ConflictService();
