/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject, SignalStrength, SignalTrend, SignalCategory } from '../types/signals.types';

/**
 * Returns a numerical score (0-100) representing the strength value.
 */
export function calculateSignalStrength(strength: SignalStrength): number {
  switch (strength) {
    case 'Very Strong':
      return 100;
    case 'Strong':
      return 75;
    case 'Moderate':
      return 50;
    case 'Weak':
      return 25;
    case 'Very Weak':
      return 10;
    default:
      return 0;
  }
}

/**
 * Returns a numerical score (0-100) representing confidence level.
 */
export function calculateSignalConfidence(confidence: 'Low' | 'Medium' | 'High' | 'Very High'): number {
  switch (confidence) {
    case 'Very High':
      return 100;
    case 'High':
      return 75;
    case 'Medium':
      return 50;
    case 'Low':
      return 25;
    default:
      return 0;
  }
}

/**
 * Resolves aggregate trend direction for a group of signals based on individual signal trends.
 */
export function calculateSignalTrend(signals: SignalObject[]): 'Improving' | 'Stable' | 'Declining' {
  if (signals.length === 0) return 'Stable';
  
  let improvingCount = 0;
  let decliningCount = 0;
  
  signals.forEach(s => {
    if (s.trend === 'Improving') improvingCount++;
    else if (s.trend === 'Declining') decliningCount++;
  });

  if (improvingCount > decliningCount) return 'Improving';
  if (decliningCount > improvingCount) return 'Declining';
  return 'Stable';
}

/**
 * Generates relative mathematical weights.
 */
export function calculateSignalWeight(strength: SignalStrength, importance: 'Critical' | 'High' | 'Medium' | 'Low'): number {
  const strengthBase = calculateSignalStrength(strength) / 100; // 0.1 to 1.0
  let importanceMultiplier = 0.5;
  
  if (importance === 'Critical') importanceMultiplier = 1.0;
  else if (importance === 'High') importanceMultiplier = 0.8;
  else if (importance === 'Medium') importanceMultiplier = 0.6;
  else if (importance === 'Low') importanceMultiplier = 0.4;

  return Number((strengthBase * importanceMultiplier).toFixed(2));
}

/**
 * Organises signals by their primary categories.
 */
export function groupSignals(signals: SignalObject[]): Record<SignalCategory, SignalObject[]> {
  const groups = {} as Record<SignalCategory, SignalObject[]>;
  
  signals.forEach(signal => {
    if (!groups[signal.signalCategory]) {
      groups[signal.signalCategory] = [];
    }
    groups[signal.signalCategory].push(signal);
  });
  
  return groups;
}

/**
 * Sorts signals based on premium importance metrics.
 */
export function sortSignals(signals: SignalObject[], sortBy: 'importance' | 'timestamp' | 'strength'): SignalObject[] {
  return [...signals].sort((a, b) => {
    if (sortBy === 'timestamp') {
      return b.timestamp - a.timestamp;
    }
    
    if (sortBy === 'strength') {
      return calculateSignalStrength(b.strength) - calculateSignalStrength(a.strength);
    }

    if (sortBy === 'importance') {
      const importanceMap = { Critical: 4, High: 3, Medium: 2, Low: 1 };
      const aVal = importanceMap[a.importance] || 0;
      const bVal = importanceMap[b.importance] || 0;
      return bVal - aVal;
    }

    return 0;
  });
}

/**
 * Merges fresh signal updates to prevent double-counting or outdated inputs.
 */
export function mergeSignals(existing: SignalObject[], updates: SignalObject[]): SignalObject[] {
  const merged = [...existing];
  updates.forEach(update => {
    const idx = merged.findIndex(s => s.id === update.id);
    if (idx !== -1) {
      merged[idx] = { ...merged[idx], ...update, lastUpdated: Date.now() };
    } else {
      merged.unshift(update);
    }
  });
  return merged;
}

/**
 * Checks signals against current epoch and auto-expires matches.
 */
export function expireSignals(signals: SignalObject[]): SignalObject[] {
  const now = Date.now();
  return signals.map(signal => {
    if (signal.isActive && signal.expiryDate < now) {
      return {
        ...signal,
        isActive: false,
        status: 'Expired',
        lastUpdated: now
      };
    }
    return signal;
  });
}
