/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { SignalObject, SignalCategory, SignalStatus, SignalStrength, SignalImportance, SignalScoreCard } from '../types/signals.types';
import { signalService, SignalFilters } from '../services/signal.service';
import { signalScoreService } from '../services/signalScore.service';
import { signalHistoryService, SignalHistoryEvent } from '../services/signalHistory.service';

interface SignalState {
  signals: SignalObject[];
  selectedSignalId: string | null;
  filters: SignalFilters;
  searchQuery: string;
  selectedStockId: string; // 'ALL' or ticker
  selectedCategory: string; // 'ALL' or category
  selectedStrength: string; // 'ALL' or strength
  selectedStatus: string; // 'ALL' or status
  selectedImportance: string; // 'ALL' or importance
  
  // Getters & Calculations
  getFilteredSignals: () => SignalObject[];
  getScoreCard: () => SignalScoreCard;
  getHistoryEvents: () => SignalHistoryEvent[];
  
  // Actions
  setSelectedSignalId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setFilterStockId: (stockId: string) => void;
  setFilterCategory: (category: string) => void;
  setFilterStrength: (strength: string) => void;
  setFilterStatus: (status: string) => void;
  setFilterImportance: (importance: string) => void;
  resetFilters: () => void;
  
  // Operational mutators (simulated state changes)
  triggerSignalExpiry: (id: string) => void;
  addNewMockSignal: (signal: SignalObject) => void;
  addSignalHistory: (signalId: string, status: SignalStatus, strength: SignalStrength, value?: string, reason?: string) => void;
}

export const useSignalStore = create<SignalState>((set, get) => ({
  signals: signalService.getSignals(),
  selectedSignalId: null,
  filters: {},
  searchQuery: '',
  selectedStockId: 'ALL',
  selectedCategory: 'ALL',
  selectedStrength: 'ALL',
  selectedStatus: 'ALL',
  selectedImportance: 'ALL',

  getFilteredSignals: () => {
    const { 
      signals, 
      searchQuery, 
      selectedStockId, 
      selectedCategory, 
      selectedStrength, 
      selectedStatus, 
      selectedImportance 
    } = get();

    return signals.filter(signal => {
      // Stock Id filter
      if (selectedStockId !== 'ALL' && signal.stockId !== selectedStockId) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'ALL' && signal.signalCategory !== selectedCategory) {
        return false;
      }

      // Strength filter
      if (selectedStrength !== 'ALL' && signal.strength !== selectedStrength) {
        return false;
      }

      // Status filter
      if (selectedStatus !== 'ALL' && signal.status !== selectedStatus) {
        return false;
      }

      // Importance filter
      if (selectedImportance !== 'ALL' && signal.importance !== selectedImportance) {
        return false;
      }

      // Search query filter
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesName = signal.signalName.toLowerCase().includes(q);
        const matchesSummary = signal.summary.toLowerCase().includes(q);
        const matchesDesc = signal.description.toLowerCase().includes(q);
        const matchesTicker = signal.stockId.toLowerCase().includes(q);
        const matchesTags = signal.tags.some(t => t.toLowerCase().includes(q));

        if (!matchesName && !matchesSummary && !matchesDesc && !matchesTicker && !matchesTags) {
          return false;
        }
      }

      return true;
    });
  },

  getScoreCard: () => {
    const filtered = get().getFilteredSignals();
    return signalScoreService.calculateScoreCard(filtered);
  },

  getHistoryEvents: () => {
    return signalHistoryService.getUnifiedHistoryLog();
  },

  setSelectedSignalId: (id) => set({ selectedSignalId: id }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setFilterStockId: (stockId) => set({ selectedStockId: stockId }),
  
  setFilterCategory: (category) => set({ selectedCategory: category }),
  
  setFilterStrength: (strength) => set({ selectedStrength: strength }),
  
  setFilterStatus: (status) => set({ selectedStatus: status }),
  
  setFilterImportance: (importance) => set({ selectedImportance: importance }),

  resetFilters: () => set({
    searchQuery: '',
    selectedStockId: 'ALL',
    selectedCategory: 'ALL',
    selectedStrength: 'ALL',
    selectedStatus: 'ALL',
    selectedImportance: 'ALL'
  }),

  triggerSignalExpiry: (id) => {
    signalService.expireSignal(id);
    set({ signals: [...signalService.getSignals()] });
  },

  addNewMockSignal: (signal) => {
    signalService.createSignal(signal);
    set({ signals: [...signalService.getSignals()] });
  },

  addSignalHistory: (signalId, status, strength, value, reason) => {
    signalHistoryService.addHistoryItem(signalId, status, strength, value, reason);
    set({ signals: [...signalService.getSignals()] });
  }
}));
