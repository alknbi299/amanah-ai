/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';

export type RecoverySegment = 'ALL' | 'PORTFOLIO' | 'WATCHLIST';

interface RecoveryState {
  selectedStockId: string | null;
  searchQuery: string;
  activeStageFilter: string;
  selectedSegment: RecoverySegment;
  setSelectedStockId: (stockId: string | null) => void;
  setSearchQuery: (query: string) => void;
  setActiveStageFilter: (stage: string) => void;
  setSelectedSegment: (segment: RecoverySegment) => void;
  resetFilters: () => void;
}

export const useRecoveryStore = create<RecoveryState>((set) => ({
  selectedStockId: null,
  searchQuery: '',
  activeStageFilter: 'ALL',
  selectedSegment: 'ALL',
  setSelectedStockId: (stockId) => set({ selectedStockId: stockId }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setActiveStageFilter: (stage) => set({ activeStageFilter: stage }),
  setSelectedSegment: (segment) => set({ selectedSegment: segment }),
  resetFilters: () => set({
    searchQuery: '',
    activeStageFilter: 'ALL',
    selectedSegment: 'ALL'
  })
}));
