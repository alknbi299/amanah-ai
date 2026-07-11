/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnalystEvaluation, CommitteeConfidenceLevel } from '../types/committee.types';
import { calculateCommitteeConfidence } from '../utils/committee.utils';

export class ConfidenceService {
  /**
   * Compiles confidence weights and identifies outliers or pillars
   */
  getConfidenceMetrics(analysts: AnalystEvaluation[]): {
    committeeConfidence: CommitteeConfidenceLevel;
    averageScore: number;
    highestConfidenceAnalysts: string[];
    lowestConfidenceAnalysts: string[];
  } {
    const committeeConfidence = calculateCommitteeConfidence(analysts);
    
    if (analysts.length === 0) {
      return {
        committeeConfidence: 'Medium',
        averageScore: 50,
        highestConfidenceAnalysts: [],
        lowestConfidenceAnalysts: []
      };
    }

    const averageScore = Math.round(
      analysts.reduce((sum, a) => sum + a.confidenceScore, 0) / analysts.length
    );

    const sorted = [...analysts].sort((a, b) => b.confidenceScore - a.confidenceScore);
    const highestConfidenceAnalysts = sorted.slice(0, 2).map(a => `${a.name} (${a.confidenceScore}%)`);
    const lowestConfidenceAnalysts = [...sorted].reverse().slice(0, 2).map(a => `${a.name} (${a.confidenceScore}%)`);

    return {
      committeeConfidence,
      averageScore,
      highestConfidenceAnalysts,
      lowestConfidenceAnalysts
    };
  }
}

export const confidenceService = new ConfidenceService();
