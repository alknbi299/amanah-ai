/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useUIStore, AppView } from './ui.store';
import { usePortfolioStore as useModularPortfolioStore } from './portfolio.store';
import { useSettingsStore } from './settings.store';
import { useChatStore } from './chat.store';
import { useMarketStore } from './market.store';

export type { AppView };

export const usePortfolioStore = () => {
  const { currentView, selectedStockTicker, setView } = useUIStore();
  const { 
    holdings, 
    transactions,
    watchlistItems,
    goals,
    addHolding, 
    updateHolding, 
    deleteHolding, 
    addTransaction,
    deleteTransaction,
    addWatchlist,
    removeWatchlist,
    updateWatchlistItem,
    addGoal,
    updateGoalProgress,
    deleteGoal,
    getPortfolioStats 
  } = useModularPortfolioStore();
  const { settings, updateSettings } = useSettingsStore();
  const { chatMessages, chatLoading, sendMessage, clearChat } = useChatStore();
  const { stocks } = useMarketStore();

  return {
    stocks,
    holdings,
    transactions,
    watchlistItems,
    goals,
    settings,
    currentView,
    selectedStockTicker,
    chatMessages,
    chatLoading,
    setView,
    addHolding,
    updateHolding,
    deleteHolding,
    addTransaction,
    deleteTransaction,
    addWatchlist,
    removeWatchlist,
    updateWatchlistItem,
    addGoal,
    updateGoalProgress,
    deleteGoal,
    updateSettings,
    sendMessage,
    clearChat,
    getPortfolioStats,
  };
};
