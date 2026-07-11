/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useAuthStore } from '../store/auth.store';
import { usePortfolioStore } from '../../../store/portfolioStore';
import { syncService } from '../services/sync.service';

interface AuthContextType {
  initialized: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { initialize, isAuthenticated, user, triggerSync } = useAuthStore();
  const portfolioState = usePortfolioStore();

  useEffect(() => {
    // Perform initial session checks on startup
    initialize();
  }, [initialize]);

  useEffect(() => {
    if (isAuthenticated && user) {
      // Assemble full payload for secure automated cloud sync
      const getLatestData = () => ({
        portfolio: portfolioState.holdings,
        transactions: portfolioState.transactions,
        watchlist: portfolioState.watchlistItems,
        signals: [], // Hook into signals if any
        recoveryHistory: [],
        knowledgeTimeline: [],
        committeeHistory: [],
        workspacePreferences: { currentView: portfolioState.currentView },
        settings: portfolioState.settings,
        savedReports: [],
        updatedAt: new Date().toISOString()
      });

      // Start automatic synchronization loop every 45 seconds
      syncService.startAutoSync(
        user.uid,
        getLatestData,
        (syncedAt) => {
          useAuthStore.setState({ lastSyncedAt: syncedAt, syncStatus: 'synced' });
        }
      );

      return () => {
        syncService.stopAutoSync();
      };
    }
  }, [isAuthenticated, user, portfolioState.holdings, portfolioState.transactions, portfolioState.watchlistItems, portfolioState.settings]);

  return (
    <AuthContext.Provider value={{ initialized: true }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
