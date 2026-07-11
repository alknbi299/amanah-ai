/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';

export type AppView = 'dashboard' | 'portfolio' | 'holding-detail' | 'ai-chat' | 'about' | 'settings' | 'watchlist' | 'goals' | 'insights' | 'market' | 'sector-detail' | 'intelligence' | 'todays-decisions' | 'decision-detail' | 'signals-dashboard' | 'signals-history' | 'recovery-dashboard' | 'explainability-dashboard' | 'knowledge-dashboard' | 'committee-room' | 'capital-allocation' | 'data-platform' | 'account' | 'import' | 'automation' | 'diagnostics' | 'beta';

interface UIState {
  currentView: AppView;
  selectedStockTicker: string | null;
  setView: (view: AppView, ticker?: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  currentView: 'dashboard',
  selectedStockTicker: null,
  setView: (view, ticker = null) => {
    set({ currentView: view, selectedStockTicker: ticker });
  },
}));
