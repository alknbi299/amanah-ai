/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject, SignalCategory } from '../../signals/types/signals.types';
import { 
  RecoveryStage, 
  RecoveryStrength, 
  RecoveryTrend, 
  RecoveryConfidence, 
  RecoveryHistoryItem, 
  RecoverySignalSnapshot 
} from '../types/recovery.types';

/**
 * Calculates a detailed, granular Recovery Score (0 - 100).
 * This score is explainable: positive weights vs total weights, with premium factors.
 */
export function calculateRecoveryScore(signals: SignalObject[]): number {
  if (signals.length === 0) return 50; // Neutral baseline

  let positiveScore = 0;
  let totalScore = 0;

  signals.forEach(signal => {
    // Strength multiplier: Very Strong = 100, Strong = 75, Moderate = 50, Weak = 25, Very Weak = 10
    let strengthWeight = 50;
    if (signal.strength === 'Very Strong') strengthWeight = 100;
    else if (signal.strength === 'Strong') strengthWeight = 75;
    else if (signal.strength === 'Moderate') strengthWeight = 50;
    else if (signal.strength === 'Weak') strengthWeight = 25;
    else if (signal.strength === 'Very Weak') strengthWeight = 10;

    // Importance multiplier: Critical = 1.0, High = 0.8, Medium = 0.6, Low = 0.4
    let importanceMultiplier = 0.6;
    if (signal.importance === 'Critical') importanceMultiplier = 1.0;
    else if (signal.importance === 'High') importanceMultiplier = 0.8;
    else if (signal.importance === 'Medium') importanceMultiplier = 0.6;
    else if (signal.importance === 'Low') importanceMultiplier = 0.4;

    const calculatedWeight = (strengthWeight / 100) * importanceMultiplier;

    if (signal.signalType === 'Positive') {
      positiveScore += calculatedWeight;
      totalScore += calculatedWeight;
    } else if (signal.signalType === 'Negative') {
      totalScore += calculatedWeight;
    } else {
      // Neutral contributes slightly to baseline or represents uncertainty
      totalScore += calculatedWeight * 0.5;
    }
  });

  if (totalScore === 0) return 50;
  
  const finalScore = Math.round((positiveScore / totalScore) * 100);
  return Math.min(100, Math.max(0, finalScore));
}

/**
 * Computes category-specific scores based on signal groups.
 */
export function groupRecoverySignals(signals: SignalObject[]) {
  const categories: Record<string, SignalObject[]> = {
    Fundamental: [],
    Technical: [],
    News: [],
    Portfolio: [],
    Valuation: [],
    Macro: [],
    Risk: [],
  };

  signals.forEach(s => {
    let cat = s.signalCategory as string;
    if (cat === 'Shariah' || cat === 'Growth') cat = 'Fundamental';
    if (cat === 'Corporate Actions') cat = 'News';
    
    if (categories[cat]) {
      categories[cat].push(s);
    } else {
      // Fallback
      categories.Fundamental.push(s);
    }
  });

  const categoryScores: Record<string, number> = {};
  Object.keys(categories).forEach(key => {
    categoryScores[key] = calculateRecoveryScore(categories[key]);
  });

  return {
    categories,
    scores: categoryScores as {
      Fundamental: number;
      Technical: number;
      News: number;
      Portfolio: number;
      Valuation: number;
      Macro: number;
      Risk: number;
    }
  };
}

/**
 * Determines the Stage of Recovery based on mathematical thresholds and metrics.
 */
export function calculateRecoveryStage(score: number, signals: SignalObject[]): RecoveryStage {
  if (signals.length === 0) return 'Unknown';

  const positiveCount = signals.filter(s => s.signalType === 'Positive').length;
  const negativeCount = signals.filter(s => s.signalType === 'Negative').length;
  const ratio = positiveCount / (positiveCount + negativeCount || 1);

  if (score <= 25) {
    return 'Strong Downtrend';
  } else if (score > 25 && score <= 45) {
    return 'Weak Downtrend';
  } else if (score > 45 && score <= 55) {
    return 'Possible Bottom Formation';
  } else if (score > 55 && score <= 70) {
    return 'Early Recovery';
  } else if (score > 70 && score <= 85) {
    return 'Confirmed Recovery';
  } else if (score > 85) {
    return 'Strong Uptrend';
  }

  return 'Unknown';
}

/**
 * Calculates Recovery Probability (0 - 100%).
 * Integrates confidence adjustments for robust precision.
 */
export function calculateRecoveryProbability(score: number, confidence: RecoveryConfidence): number {
  let multiplier = 1.0;
  if (confidence === 'Very High') multiplier = 1.05;
  if (confidence === 'High') multiplier = 1.0;
  if (confidence === 'Medium') multiplier = 0.95;
  if (confidence === 'Low') multiplier = 0.85;

  const rawProbability = score * multiplier;
  return Math.min(99, Math.max(1, Math.round(rawProbability))); // Never claim 100% certainty, hence max 99%
}

/**
 * Evaluates the Overall Confidence of evidence.
 */
export function calculateRecoveryConfidence(signals: SignalObject[]): RecoveryConfidence {
  if (signals.length === 0) return 'Low';

  let totalWeight = 0;
  let highConfidenceWeight = 0;

  signals.forEach(s => {
    let weight = 1;
    if (s.importance === 'Critical') weight = 4;
    else if (s.importance === 'High') weight = 3;
    else if (s.importance === 'Medium') weight = 2;

    totalWeight += weight;

    if (s.confidence === 'Very High' || s.confidence === 'High') {
      highConfidenceWeight += weight;
    }
  });

  const ratio = highConfidenceWeight / totalWeight;

  if (ratio >= 0.75) return 'Very High';
  if (ratio >= 0.50) return 'High';
  if (ratio >= 0.25) return 'Medium';
  return 'Low';
}

/**
 * Determines the direction of Recovery Scores across historical snapshots.
 */
export function calculateRecoveryTrend(history: RecoveryHistoryItem[]): RecoveryTrend {
  if (history.length < 2) return 'Stable';

  // Sort history ascendingly by timestamp
  const sorted = [...history].sort((a, b) => a.timestamp - b.timestamp);
  const previous = sorted[sorted.length - 2];
  const current = sorted[sorted.length - 1];

  const diff = current.score - previous.score;
  if (diff > 2) return 'Improving';
  if (diff < -2) return 'Declining';
  return 'Stable';
}

/**
 * Calculates the categorical strength label based on Recovery Score.
 */
export function calculateRecoveryStrength(score: number): RecoveryStrength {
  if (score >= 85) return 'Very Strong';
  if (score >= 70) return 'Strong';
  if (score >= 50) return 'Moderate';
  if (score >= 30) return 'Weak';
  return 'Very Weak';
}

/**
 * Helper to build an evidence citation summary.
 */
export function buildSignalSnapshots(signals: SignalObject[]): RecoverySignalSnapshot[] {
  return signals.map(s => ({
    signalId: s.id,
    name: s.signalName,
    type: s.signalType,
    strength: s.strength,
    category: s.signalCategory,
  }));
}
