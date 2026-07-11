/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MOCK_SIGNALS } from '../mock/signals.mock';
import { SignalObject, SignalCategory, SignalStatus, SignalStrength, SignalImportance } from '../types/signals.types';

export interface SignalFilters {
  category?: SignalCategory;
  strength?: SignalStrength;
  status?: SignalStatus;
  importance?: SignalImportance;
  stockId?: string;
  searchQuery?: string;
  isActive?: boolean;
}

export class SignalService {
  private signals: SignalObject[] = [...MOCK_SIGNALS];

  /**
   * Retrieves all signals in the repository.
   */
  public getSignals(): SignalObject[] {
    return this.signals;
  }

  /**
   * Finds a specific signal by its ID.
   */
  public getSignalById(id: string): SignalObject | undefined {
    return this.signals.find(s => s.id === id);
  }

  /**
   * Retrieves signals specific to a stock ticker or "PORTFOLIO".
   */
  public getSignalsByStockId(stockId: string): SignalObject[] {
    return this.signals.filter(s => s.stockId === stockId);
  }

  /**
   * Filter and search across the global signals pool.
   */
  public searchAndFilterSignals(filters: SignalFilters): SignalObject[] {
    return this.signals.filter(signal => {
      // Filter by Active
      if (filters.isActive !== undefined && signal.isActive !== filters.isActive) {
        return false;
      }
      
      // Filter by Stock Identifier
      if (filters.stockId && signal.stockId !== filters.stockId) {
        return false;
      }

      // Filter by Category
      if (filters.category && signal.signalCategory !== filters.category) {
        return false;
      }

      // Filter by Status
      if (filters.status && signal.status !== filters.status) {
        return false;
      }

      // Filter by Strength
      if (filters.strength && signal.strength !== filters.strength) {
        return false;
      }

      // Filter by Importance
      if (filters.importance && signal.importance !== filters.importance) {
        return false;
      }

      // Text Search
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = signal.signalName.toLowerCase().includes(query);
        const matchesSummary = signal.summary.toLowerCase().includes(query);
        const matchesDesc = signal.description.toLowerCase().includes(query);
        const matchesStock = signal.stockId.toLowerCase().includes(query);
        const matchesTags = signal.tags.some(t => t.toLowerCase().includes(query));
        
        if (!matchesName && !matchesSummary && !matchesDesc && !matchesStock && !matchesTags) {
          return false;
        }
      }

      return true;
    });
  }

  /**
   * Creates a new signal deterministically (mocking ingestion).
   */
  public createSignal(signal: SignalObject): void {
    this.signals.unshift(signal);
  }

  /**
   * Expires/Inactivates a specific signal.
   */
  public expireSignal(id: string): void {
    const idx = this.signals.findIndex(s => s.id === id);
    if (idx !== -1) {
      this.signals[idx] = {
        ...this.signals[idx],
        isActive: false,
        status: 'Expired',
        expiryDate: Date.now(),
        lastUpdated: Date.now()
      };
    }
  }
}

export const signalService = new SignalService();
