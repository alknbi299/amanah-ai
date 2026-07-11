/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CommitteeResult, CommitteeDashboardStats, BehaviouralCoachReport } from '../types/committee.types';
import { analystService } from './analyst.service';
import { consensusService } from './consensus.service';
import { confidenceService } from './confidence.service';
import { majorityService } from './majority.service';
import { committeeHistoryService } from './history.service';
import { MOCK_COMMITTEE_DASHBOARD, MOCK_BEHAVIOURAL_COACH } from '../mock/committee.mock';

export class CommitteeService {
  /**
   * Compiles the comprehensive, explainable Committee Result for a specific stock
   */
  getCommitteeResult(stockId: string): CommitteeResult {
    const formattedId = stockId.toUpperCase();
    const analysts = analystService.getAnalystsForStock(formattedId);
    
    // Calculate consensus aspects
    const consensus = consensusService.getConsensusModel(analysts);
    
    // Calculate confidence aspects
    const confidence = confidenceService.getConfidenceMetrics(analysts);
    
    // Synthesize qualitative opinions
    const opinions = majorityService.synthesizeOpinions(analysts);

    // Build some default descriptive text summary if not hardcoded
    let summaryText = `The Amanah Investment Committee has convened on ${formattedId}. Based on a structured alignment of 10 distinct analytical specialist categories, the consensus recommends a "${consensus.finalRecommendation}" stance with a score of ${consensus.consensusScore}/100.`;
    
    if (formattedId === 'DANGCEM') {
      summaryText = 'Amanah AI Committee confirms a high-conviction "Buy Gradually" stance on Dangote Cement. The successful N42B non-interest write-down significantly optimizes interest coverage and compliance ratios. Although technical breakouts are robust, fundamental risk boundaries suggest gradual tranche accumulation to mitigate commodity-input cost spikes.';
    } else if (formattedId === 'MTNN') {
      summaryText = 'The committee adopts a defensive "Hold" position on MTN Nigeria. While subscribers and MoMo wallets expand aggressively, dollar-indexed tower lease liabilities represent massive near-term headwinds. Shariah margins are close to the 33% threshold, demanding highly cautious capital preservation.';
    } else if (formattedId === 'NESTLE') {
      summaryText = 'The committee advises extreme caution on Nestle Nigeria with a "Wait" or "Reduce" priority. Raw input inflation is severely compressing operating margins, while recent dividend halts have removed yield defense buffers.';
    }

    return {
      stockId: formattedId,
      finalRecommendation: consensus.finalRecommendation,
      consensusScore: consensus.consensusScore,
      committeeConfidence: confidence.committeeConfidence,
      majorityOpinion: opinions.majorityOpinion,
      minorityOpinion: opinions.minorityOpinion,
      agreementPercentage: consensus.agreementPercentage,
      summary: summaryText,
      keyReasons: opinions.mergedEvidence.supportingEvidence,
      risks: opinions.mergedEvidence.risks,
      reviewDate: formattedId === 'DANGCEM' ? 'Next Board Earnings Audit (Sept 2026)' : 'Next Compliance Review (Aug 2026)',
      lastUpdated: Date.now()
    };
  }

  /**
   * Retrieves overall committee dashboard stats
   */
  getCommitteeDashboardStats(): CommitteeDashboardStats {
    return MOCK_COMMITTEE_DASHBOARD;
  }

  /**
   * Retrieves the comprehensive Behavioural Coach report
   */
  getBehaviouralReport(): BehaviouralCoachReport {
    return MOCK_BEHAVIOURAL_COACH;
  }
}

export const committeeService = new CommitteeService();
