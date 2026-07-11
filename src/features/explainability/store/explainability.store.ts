/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { ExplanationType, ExplanationConfidence } from '../types/explainability.types';

interface ExplainabilityState {
  selectedStockId: string;
  activeExplanationType: ExplanationType;
  selectedEvidenceSourceId: string | null;
  activeThesisTab: 'bull' | 'bear' | 'neutral';
  viewMode: 'standard' | 'compare';
  searchQuery: string;
  setSelectedStockId: (stockId: string) => void;
  setActiveExplanationType: (type: ExplanationType) => void;
  setSelectedEvidenceSourceId: (id: string | null) => void;
  setActiveThesisTab: (tab: 'bull' | 'bear' | 'neutral') => void;
  setViewMode: (mode: 'standard' | 'compare') => void;
  setSearchQuery: (query: string) => void;
}

export const useExplainabilityStore = create<ExplainabilityState>((set) => ({
  selectedStockId: 'DANGCEM',
  activeExplanationType: 'Recovery Explanation',
  selectedEvidenceSourceId: null,
  activeThesisTab: 'bull',
  viewMode: 'standard',
  searchQuery: '',
  setSelectedStockId: (stockId) => set({ selectedStockId: stockId }),
  setActiveExplanationType: (type) => set({ activeExplanationType: type }),
  setSelectedEvidenceSourceId: (id) => set({ selectedEvidenceSourceId: id }),
  setActiveThesisTab: (tab) => set({ activeThesisTab: tab }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setSearchQuery: (query) => set({ searchQuery: query })
}));
