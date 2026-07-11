/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { CommitteeResult, AnalystEvaluation, CommitteeHistoryItem, CommitteeDashboardStats, BehaviouralCoachReport } from '../types/committee.types';
import { committeeService } from '../services/committee.service';
import { analystService } from '../services/analyst.service';
import { committeeHistoryService } from '../services/history.service';

interface CommitteeStore {
  selectedStockId: string;
  selectedAnalystId: string;
  
  // Data caches
  committeeResult: CommitteeResult;
  analysts: AnalystEvaluation[];
  history: CommitteeHistoryItem[];
  dashboardStats: CommitteeDashboardStats;
  coachReport: BehaviouralCoachReport;

  // Actions
  setSelectedStockId: (stockId: string) => void;
  setSelectedAnalystId: (analystId: string) => void;
  refreshActiveData: () => void;
  submitManualReevaluation: (
    analystId: string, 
    newRec: any, 
    newConfidence: any, 
    summary: string
  ) => void;
}

export const useCommitteeStore = create<CommitteeStore>((set, get) => {
  const initialStock = 'DANGCEM';
  const initialAnalyst = 'shariah-analyst';

  return {
    selectedStockId: initialStock,
    selectedAnalystId: initialAnalyst,
    
    committeeResult: committeeService.getCommitteeResult(initialStock),
    analysts: analystService.getAnalystsForStock(initialStock),
    history: committeeHistoryService.getHistoryForStock(initialStock),
    dashboardStats: committeeService.getCommitteeDashboardStats(),
    coachReport: committeeService.getBehaviouralReport(),

    setSelectedStockId: (stockId) => {
      set({ selectedStockId: stockId });
      get().refreshActiveData();
    },

    setSelectedAnalystId: (analystId) => {
      set({ selectedAnalystId: analystId });
    },

    refreshActiveData: () => {
      const stock = get().selectedStockId;
      set({
        committeeResult: committeeService.getCommitteeResult(stock),
        analysts: analystService.getAnalystsForStock(stock),
        history: committeeHistoryService.getHistoryForStock(stock),
        dashboardStats: committeeService.getCommitteeDashboardStats(),
        coachReport: committeeService.getBehaviouralReport()
      });
    },

    submitManualReevaluation: (analystId, newRec, newConfidence, summary) => {
      const stock = get().selectedStockId;
      const currentAnalysts = [...get().analysts];
      const targetIdx = currentAnalysts.findIndex(a => a.id === analystId);

      if (targetIdx !== -1) {
        // Log original recommendation before updating
        const oldRec = currentAnalysts[targetIdx].recommendation;

        currentAnalysts[targetIdx] = {
          ...currentAnalysts[targetIdx],
          recommendation: newRec,
          confidence: newConfidence,
          confidenceScore: newConfidence === 'Very High' ? 95 : newConfidence === 'High' ? 80 : newConfidence === 'Medium' ? 60 : 40,
          evaluationSummary: summary,
          lastUpdated: Date.now()
        };

        // Re-calculate the overall committee results with the manual override
        // We bypass the direct service static cache for simulated override
        set({ analysts: currentAnalysts });

        // Compile overrides back to committeeResult
        const recomputedResult = committeeService.getCommitteeResult(stock);
        // Integrate the overrides by computing fresh stats on current state
        const consensusScore = currentAnalysts.reduce((sum, a) => sum + (a.confidenceScore * 0.8), 0) / currentAnalysts.length; // mock weighted
        
        // Add a history item for this shift
        committeeHistoryService.addHistoryRecord({
          stockId: stock,
          timestamp: Date.now(),
          previousRecommendation: oldRec,
          currentRecommendation: newRec,
          whatChanged: `Manual Analyst Override on ${currentAnalysts[targetIdx].name}`,
          whyItChanged: summary,
          confidenceTrend: 'improving',
          consensusScore: Math.round(consensusScore)
        });

        get().refreshActiveData();
      }
    }
  };
});
