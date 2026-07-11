/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useSignalStore } from '../store/signal.store';
import { signalRelationshipService } from '../services/signalRelationship.service';
import { portfolioSignalService } from '../services/portfolioSignal.service';
import { marketSignalService } from '../services/marketSignal.service';

export function useSignals() {
  const {
    signals,
    selectedSignalId,
    searchQuery,
    selectedStockId,
    selectedCategory,
    selectedStrength,
    selectedStatus,
    selectedImportance,
    getFilteredSignals,
    getScoreCard,
    getHistoryEvents,
    setSelectedSignalId,
    setSearchQuery,
    setFilterStockId,
    setFilterCategory,
    setFilterStrength,
    setFilterStatus,
    setFilterImportance,
    resetFilters,
    triggerSignalExpiry,
    addNewMockSignal,
    addSignalHistory
  } = useSignalStore();

  const filteredSignals = getFilteredSignals();
  const scoreCard = getScoreCard();
  const historyEvents = getHistoryEvents();

  return {
    signals,
    filteredSignals,
    scoreCard,
    historyEvents,
    selectedSignalId,
    searchQuery,
    selectedStockId,
    selectedCategory,
    selectedStrength,
    selectedStatus,
    selectedImportance,
    
    // Filter setters
    setSelectedSignalId,
    setSearchQuery,
    setFilterStockId,
    setFilterCategory,
    setFilterStrength,
    setFilterStatus,
    setFilterImportance,
    resetFilters,
    
    // Mutation simulation
    triggerSignalExpiry,
    addNewMockSignal,
    addSignalHistory,

    // Relationship resolution
    getOutgoingRelationships: (id: string) => 
      signalRelationshipService.getOutgoingRelationships(id),
    getIncomingRelationships: (id: string) => 
      signalRelationshipService.getIncomingRelationships(id),
    getNetRelationshipInfluence: (id: string) => 
      signalRelationshipService.getNetRelationshipInfluence(id),

    // Special services
    portfolioPurityRatio: portfolioSignalService.getWeightedPortfolioPurity(),
    hasCriticalPortfolioThreats: portfolioSignalService.hasCriticalPortfolioThreats(),
    marketSentiment: marketSignalService.getMarketSentimentRatio()
  };
}
