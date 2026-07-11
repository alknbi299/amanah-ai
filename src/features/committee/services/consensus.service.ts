/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnalystEvaluation, AnalystRecommendation } from '../types/committee.types';
import { calculateConsensus, calculateAgreement, getFinalRecommendationFromScore } from '../utils/committee.utils';

export class ConsensusService {
  /**
   * Evaluates individual analyst signals to compile a consensus model
   */
  getConsensusModel(analysts: AnalystEvaluation[]): {
    consensusScore: number;
    agreementPercentage: number;
    finalRecommendation: AnalystRecommendation;
    opinionDistribution: Record<AnalystRecommendation, number>;
  } {
    const consensusScore = calculateConsensus(analysts);
    const agreementPercentage = calculateAgreement(analysts);
    const finalRecommendation = getFinalRecommendationFromScore(consensusScore);

    // Distribution
    const opinionDistribution = {} as Record<AnalystRecommendation, number>;
    analysts.forEach(a => {
      opinionDistribution[a.recommendation] = (opinionDistribution[a.recommendation] || 0) + 1;
    });

    return {
      consensusScore,
      agreementPercentage,
      finalRecommendation,
      opinionDistribution
    };
  }
}

export const consensusService = new ConsensusService();
