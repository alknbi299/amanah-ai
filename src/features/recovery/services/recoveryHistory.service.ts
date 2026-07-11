/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RecoveryHistoryItem, RecoveryTrend } from '../types/recovery.types';
import { calculateRecoveryTrend } from '../utils/recovery.utils';

export const recoveryHistoryService = {
  /**
   * Resolves the trend direction across historical snapshots.
   */
  getRecoveryTrend(history: RecoveryHistoryItem[]): RecoveryTrend {
    return calculateRecoveryTrend(history);
  },

  /**
   * Builds mock chronological state evolution items for the historical chart.
   */
  generateMockHistory(baseScore: number, daysBackCount = 5): RecoveryHistoryItem[] {
    const history: RecoveryHistoryItem[] = [];
    const now = Date.now();
    const oneDay = 24 * 3600 * 1000;

    for (let i = daysBackCount; i >= 0; i--) {
      const timestamp = now - i * oneDay;
      // Gently fluctuate score backwards
      const scoreVariance = Math.sin(i) * 6 - (i * 2);
      const score = Math.min(98, Math.max(15, Math.round(baseScore + scoreVariance)));
      
      let confidence: RecoveryHistoryItem['confidence'] = 'High';
      if (score < 40) confidence = 'Medium';
      else if (score > 80) confidence = 'Very High';

      let stage: RecoveryHistoryItem['stage'] = 'Early Recovery';
      if (score <= 25) stage = 'Strong Downtrend';
      else if (score <= 45) stage = 'Weak Downtrend';
      else if (score <= 55) stage = 'Possible Bottom Formation';
      else if (score <= 70) stage = 'Early Recovery';
      else if (score <= 85) stage = 'Confirmed Recovery';
      else stage = 'Strong Uptrend';

      const probability = Math.round(score * (confidence === 'Very High' ? 1.05 : confidence === 'Medium' ? 0.95 : 1.0));

      history.push({
        timestamp,
        score,
        probability: Math.min(99, probability),
        stage,
        confidence,
        reason: i === 0 ? 'Current trace matching live ingest.' : `Historical calibration audit - day minus ${i}.`
      });
    }

    return history;
  }
};
