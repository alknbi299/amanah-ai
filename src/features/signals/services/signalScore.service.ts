/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject, SignalScoreCard } from '../types/signals.types';
import { signalService } from './signal.service';
import { 
  calculateSignalStrength, 
  calculateSignalConfidence, 
  calculateSignalTrend, 
  groupSignals 
} from '../utils/signals.utils';

export class SignalScoreService {
  /**
   * Calculates a full consolidated score card for a group of signals.
   */
  public calculateScoreCard(signals: SignalObject[]): SignalScoreCard {
    const activeSignals = signals.filter(s => s.isActive);
    
    let positiveCount = 0;
    let negativeCount = 0;
    let neutralCount = 0;

    activeSignals.forEach(s => {
      if (s.signalType === 'Positive') positiveCount++;
      else if (s.signalType === 'Negative') negativeCount++;
      else neutralCount++;
    });

    const signalBalance = positiveCount - negativeCount;

    // Strength average mapping (Very Strong = 100, Strong = 75, Moderate = 50, Weak = 25, Very Weak = 10)
    let totalStrengthScore = 0;
    activeSignals.forEach(s => {
      totalStrengthScore += calculateSignalStrength(s.strength);
    });
    const averageStrengthScore = activeSignals.length > 0 
      ? Math.round(totalStrengthScore / activeSignals.length) 
      : 0;

    // Confidence average mapping (Very High = 100, High = 75, Medium = 50, Low = 25)
    let totalConfidenceScore = 0;
    activeSignals.forEach(s => {
      totalConfidenceScore += calculateSignalConfidence(s.confidence);
    });
    const averageConfidenceScore = activeSignals.length > 0
      ? Math.round(totalConfidenceScore / activeSignals.length)
      : 0;

    // Determine aggregate trend direction
    const trendDirection = calculateSignalTrend(activeSignals);

    // Density is the volume of active signals
    const signalDensity = activeSignals.length;

    // Freshness computation: find the most recently updated timestamp
    let lastUpdated = 0;
    activeSignals.forEach(s => {
      if (s.lastUpdated > lastUpdated) lastUpdated = s.lastUpdated;
    });

    let signalFreshness = 'No active signals';
    if (lastUpdated > 0) {
      const diffMs = Date.now() - lastUpdated;
      const diffHours = Math.floor(diffMs / (1000 * 3600));
      if (diffHours < 1) {
        signalFreshness = 'Extremely Fresh (Updated < 1h ago)';
      } else if (diffHours < 24) {
        signalFreshness = `Fresh (Updated ${diffHours}h ago)`;
      } else {
        const diffDays = Math.floor(diffHours / 24);
        signalFreshness = `Stable (Updated ${diffDays}d ago)`;
      }
    }

    return {
      positiveCount,
      negativeCount,
      neutralCount,
      signalBalance,
      averageStrengthScore,
      averageConfidenceScore,
      trendDirection,
      signalDensity,
      signalFreshness
    };
  }

  /**
   * Generates signal scorecards for a specific stock.
   */
  public getStockScoreCard(stockId: string): SignalScoreCard {
    const stockSignals = signalService.getSignalsByStockId(stockId);
    return this.calculateScoreCard(stockSignals);
  }

  /**
   * Generates global/portfolio level signal score card.
   */
  public getGlobalScoreCard(): SignalScoreCard {
    const allSignals = signalService.getSignals();
    return this.calculateScoreCard(allSignals);
  }
}

export const signalScoreService = new SignalScoreService();
