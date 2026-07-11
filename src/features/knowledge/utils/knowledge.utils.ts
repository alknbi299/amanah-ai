/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KnowledgeEvent, KnowledgeRelationship, ConvictionHistoryPoint } from '../types/knowledge.types';

/**
 * Merges two arrays of knowledge events, deduplicating by event ID.
 */
export function mergeKnowledge(eventsA: KnowledgeEvent[], eventsB: KnowledgeEvent[]): KnowledgeEvent[] {
  const mergedMap = new Map<string, KnowledgeEvent>();
  
  eventsA.forEach(event => mergedMap.set(event.id, event));
  eventsB.forEach(event => mergedMap.set(event.id, event));
  
  return Array.from(mergedMap.values());
}

/**
 * Adds a new connection (relationship) in the knowledge graph.
 */
export function linkKnowledge(
  relationship: KnowledgeRelationship, 
  existingRelationships: KnowledgeRelationship[]
): KnowledgeRelationship[] {
  const exists = existingRelationships.some(
    r => r.sourceId === relationship.sourceId && 
         r.targetId === relationship.targetId && 
         r.relationship === relationship.relationship
  );
  
  if (exists) {
    return existingRelationships;
  }
  
  return [...existingRelationships, relationship];
}

/**
 * Sorts knowledge events chronologically (default is descending/most recent first).
 */
export function sortTimeline(events: KnowledgeEvent[], ascending: boolean = false): KnowledgeEvent[] {
  return [...events].sort((a, b) => {
    return ascending ? a.timestamp - b.timestamp : b.timestamp - a.timestamp;
  });
}

/**
 * Calculates conviction and confidence trends, including current state and previous state velocity.
 */
export interface ConvictionTrend {
  currentConviction: number;
  currentConfidence: number;
  currentRecovery: number;
  currentDecision: number;
  convictionDelta: number;
  confidenceDelta: number;
  recoveryDelta: number;
  decisionDelta: number;
  direction: 'up' | 'down' | 'flat';
  velocityText: string;
}

export function calculateConvictionTrend(points: ConvictionHistoryPoint[], stockId: string): ConvictionTrend {
  const stockPoints = points
    .filter(p => p.stockId === stockId)
    .sort((a, b) => a.timestamp - b.timestamp); // ascending

  if (stockPoints.length === 0) {
    return {
      currentConviction: 0,
      currentConfidence: 0,
      currentRecovery: 0,
      currentDecision: 0,
      convictionDelta: 0,
      confidenceDelta: 0,
      recoveryDelta: 0,
      decisionDelta: 0,
      direction: 'flat',
      velocityText: 'No conviction data logged'
    };
  }

  const latest = stockPoints[stockPoints.length - 1];
  const previous = stockPoints.length > 1 ? stockPoints[stockPoints.length - 2] : null;

  const convictionDelta = previous ? latest.convictionScore - previous.convictionScore : 0;
  const confidenceDelta = previous ? latest.confidenceScore - previous.confidenceScore : 0;
  const recoveryDelta = previous ? latest.recoveryScore - previous.recoveryScore : 0;
  const decisionDelta = previous ? latest.decisionScore - previous.decisionScore : 0;

  let direction: 'up' | 'down' | 'flat' = 'flat';
  if (convictionDelta > 0) direction = 'up';
  else if (convictionDelta < 0) direction = 'down';

  let velocityText = 'Stable';
  if (convictionDelta > 5) {
    velocityText = 'Rapidly improving conviction momentum';
  } else if (convictionDelta > 0) {
    velocityText = 'Gradually improving momentum';
  } else if (convictionDelta < -5) {
    velocityText = 'Severe confidence depletion event';
  } else if (convictionDelta < 0) {
    velocityText = 'Softening conviction profile';
  }

  return {
    currentConviction: latest.convictionScore,
    currentConfidence: latest.confidenceScore,
    currentRecovery: latest.recoveryScore,
    currentDecision: latest.decisionScore,
    convictionDelta,
    confidenceDelta,
    recoveryDelta,
    decisionDelta,
    direction,
    velocityText
  };
}

/**
 * Direct comparison analysis between a previous recommendation rating and current rating.
 */
export interface DecisionComparison {
  isUpgrade: boolean;
  isDowngrade: boolean;
  ratingShift: string;
  severity: 'minor' | 'major';
}

export function compareDecisions(prevRating: string, currentRating: string): DecisionComparison {
  const ratingsOrder = ['REDUCE', 'UNDERWEIGHT', 'HOLD', 'ACCUMULATE', 'STRONG BUY'];
  const prevIndex = ratingsOrder.indexOf(prevRating.toUpperCase());
  const currentIndex = ratingsOrder.indexOf(currentRating.toUpperCase());

  const isUpgrade = currentIndex > prevIndex;
  const isDowngrade = currentIndex < prevIndex;
  const indexDiff = Math.abs(currentIndex - prevIndex);

  return {
    isUpgrade,
    isDowngrade,
    ratingShift: `${prevRating} → ${currentRating}`,
    severity: indexDiff > 1 ? 'major' : 'minor'
  };
}

/**
 * Builds and filters a clean global or entity-specific chronological investment timeline.
 */
export function buildTimeline(
  events: KnowledgeEvent[],
  stockId?: string,
  eventType?: string
): KnowledgeEvent[] {
  let filtered = [...events];
  
  if (stockId && stockId !== 'ALL') {
    filtered = filtered.filter(e => e.entityId === stockId || (e.tags && e.tags.includes(stockId)));
  }
  
  if (eventType && eventType !== 'ALL') {
    filtered = filtered.filter(e => e.eventType === eventType);
  }
  
  return sortTimeline(filtered);
}
