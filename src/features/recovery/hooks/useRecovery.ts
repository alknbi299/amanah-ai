/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRecoveryStore, RecoverySegment } from '../store/recovery.store';
import { useSignalStore } from '../../signals/store/signal.store';
import { recoveryService } from '../services/recovery.service';
import { RecoveryObject } from '../types/recovery.types';

export function useRecovery() {
  const {
    selectedStockId,
    searchQuery,
    activeStageFilter,
    selectedSegment,
    setSelectedStockId,
    setSearchQuery,
    setActiveStageFilter,
    setSelectedSegment,
    resetFilters
  } = useRecoveryStore();

  // Consume live signals
  const { signals } = useSignalStore();

  // Dynamically calculate recoveries based on live signals!
  const allRecoveries = recoveryService.getAllRecoveries(signals);

  // Compute aggregate statistics
  const stats = recoveryService.getAggregateStats(allRecoveries);

  // Filter based on segment (Portfolio vs Watchlist)
  const portfolioTickers = ['DANGCEM', 'MTNN', 'JAIZBANK'];
  const watchlistTickers = ['BUAFOODS', 'NASCON', 'OKOMUOIL'];

  const filteredRecoveries = allRecoveries.filter(r => {
    // Segment filter
    if (selectedSegment === 'PORTFOLIO' && !portfolioTickers.includes(r.stockId)) {
      return false;
    }
    if (selectedSegment === 'WATCHLIST' && !watchlistTickers.includes(r.stockId)) {
      return false;
    }

    // Stage filter
    if (activeStageFilter !== 'ALL' && r.recoveryStage !== activeStageFilter) {
      return false;
    }

    // Search query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchesTicker = r.stockId.toLowerCase().includes(q);
      const matchesStage = r.recoveryStage.toLowerCase().includes(q);
      const matchesEvidence = r.evidenceSummary.toLowerCase().includes(q);
      const matchesSupporting = r.supportingEvidence.some(e => e.toLowerCase().includes(q));
      
      return matchesTicker || matchesStage || matchesEvidence || matchesSupporting;
    }

    return true;
  });

  const selectedRecovery = selectedStockId 
    ? recoveryService.getRecoveryForStock(selectedStockId, signals) 
    : null;

  return {
    allRecoveries,
    filteredRecoveries,
    selectedRecovery,
    stats,
    selectedStockId,
    searchQuery,
    activeStageFilter,
    selectedSegment,
    setSelectedStockId,
    setSearchQuery,
    setActiveStageFilter,
    setSelectedSegment,
    resetFilters,
    portfolioTickers,
    watchlistTickers
  };
}
