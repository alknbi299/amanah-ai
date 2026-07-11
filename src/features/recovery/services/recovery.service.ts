/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject } from '../../signals/types/signals.types';
import { RecoveryObject } from '../types/recovery.types';
import { mockRecoveryData } from '../mock/recovery.mock';
import { recoveryScoreService } from './recoveryScore.service';
import { recoveryStageService } from './recoveryStage.service';
import { recoveryConfidenceService } from './recoveryConfidence.service';
import { recoveryHistoryService } from './recoveryHistory.service';
import { buildSignalSnapshots } from '../utils/recovery.utils';

export const recoveryService = {
  /**
   * Computes the dynamic Recovery Object for a specific stock ticker by merging
   * live signal state with high-fidelity qualitative mock evidence databases.
   */
  getRecoveryForStock(stockId: string, allSignals: SignalObject[]): RecoveryObject {
    const stockSignals = allSignals.filter(s => s.stockId === stockId && s.isActive);
    
    // Calculate live state parameters
    const recoveryScore = recoveryScoreService.getRecoveryScore(stockSignals);
    const categoryScores = recoveryScoreService.getCategoryScores(stockSignals);
    const confidence = recoveryConfidenceService.getRecoveryConfidence(stockSignals);
    const recoveryProbability = recoveryConfidenceService.getRecoveryProbability(recoveryScore, confidence);
    const recoveryStage = recoveryStageService.getRecoveryStage(recoveryScore, stockSignals);
    const recoveryStrength = recoveryStageService.getRecoveryStrength(recoveryScore);
    
    // Retrieve mock asset structures or define fallbacks
    const details = mockRecoveryData[stockId] || {
      evidenceSummary: 'The available evidence increasingly supports the possibility that a recovery is forming, under moderate data coverage.',
      supportingEvidence: ['Underlying operating assets continue to demonstrate baseline recovery support.'],
      counterEvidence: ['Macroeconomic adjustments represent continuing secondary friction vectors.'],
      missingInformation: ['Detailed sub-segment operational data is currently pending verification.'],
      riskSummary: 'Sovereign policy and inflation indexes remain continuing risks.',
      futureAINotes: 'Downstream Sprint 8 expert consensus models should evaluate core capacity buffers.'
    };

    // Calculate historical timeline trends
    const historicalRecovery = recoveryHistoryService.generateMockHistory(recoveryScore, 6);
    const recoveryTrend = recoveryHistoryService.getRecoveryTrend(historicalRecovery);

    const positiveSignalsCount = stockSignals.filter(s => s.signalType === 'Positive').length;
    const negativeSignalsCount = stockSignals.filter(s => s.signalType === 'Negative').length;

    return {
      stockId,
      recoveryScore,
      recoveryProbability,
      confidence,
      recoveryStage,
      recoveryStrength,
      recoveryTrend,
      positiveSignalsCount,
      negativeSignalsCount,
      evidenceSummary: details.evidenceSummary || 'The available evidence increasingly supports the possibility that a recovery is forming.',
      supportingEvidence: details.supportingEvidence || [],
      counterEvidence: details.counterEvidence || [],
      missingInformation: details.missingInformation || [],
      riskSummary: details.riskSummary || 'General market uncertainty is a continuing friction.',
      reviewDate: Date.now() + 30 * 24 * 3600 * 1000, // 30 days out
      signalSnapshot: buildSignalSnapshots(stockSignals),
      historicalRecovery,
      lastUpdated: Date.now(),
      futureAINotes: details.futureAINotes,
      categoryScores
    };
  },

  /**
   * Computes the full collection of Recovery Objects for all monitored assets.
   */
  getAllRecoveries(allSignals: SignalObject[]): RecoveryObject[] {
    const stocks = ['DANGCEM', 'MTNN', 'BUAFOODS', 'JAIZBANK', 'NASCON', 'OKOMUOIL'];
    return stocks.map(stockId => this.getRecoveryForStock(stockId, allSignals));
  },

  /**
   * Evaluates aggregate Recovery Statistics across client portfolios and watchlists.
   */
  getAggregateStats(recoveries: RecoveryObject[]) {
    if (recoveries.length === 0) return null;

    const scores = recoveries.map(r => r.recoveryScore);
    const averageScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    
    const sortedByScore = [...recoveries].sort((a, b) => b.recoveryScore - a.recoveryScore);
    const highestOpportunity = sortedByScore[0];
    const lowestOpportunity = sortedByScore[sortedByScore.length - 1];

    // Count distributions across stages
    const stageDistribution: Record<string, number> = {};
    recoveries.forEach(r => {
      stageDistribution[r.recoveryStage] = (stageDistribution[r.recoveryStage] || 0) + 1;
    });

    return {
      averageScore,
      highestOpportunity,
      lowestOpportunity,
      stageDistribution
    };
  }
};
