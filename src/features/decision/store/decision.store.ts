/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { DecisionObject } from '../types/decision.types';
import { MOCK_DECISIONS } from '../mock/decision.mock';

interface DecisionState {
  decisions: DecisionObject[];
  selectedDecisionId: string | null;
  availableCash: number;
  setSelectedDecisionId: (id: string | null) => void;
  setAvailableCash: (cash: number) => void;
  updateDecisionRecommendation: (id: string, newRec: any, reason: string) => void;
}

export const useDecisionStore = create<DecisionState>((set) => ({
  decisions: MOCK_DECISIONS,
  selectedDecisionId: null,
  availableCash: 100000, // Default 100,000 NGN
  setSelectedDecisionId: (id) => set({ selectedDecisionId: id }),
  setAvailableCash: (cash) => set({ availableCash: cash }),
  updateDecisionRecommendation: (id, newRec, reason) => {
    set((state) => ({
      decisions: state.decisions.map((dec) => {
        if (dec.id === id) {
          const prevRec = dec.recommendation;
          const historyItem = {
            timestamp: Date.now(),
            recommendation: prevRec,
            reason: reason || 'Manual adjustment'
          };
          return {
            ...dec,
            previousRecommendation: prevRec,
            recommendation: newRec,
            decisionHistory: [historyItem, ...dec.decisionHistory],
            lastUpdated: Date.now()
          };
        }
        return dec;
      })
    }));
  }
}));
