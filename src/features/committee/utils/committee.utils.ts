/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnalystEvaluation, AnalystRecommendation, CommitteeConfidenceLevel } from '../types/committee.types';

// Map recommendations to a scale of 0 to 100
export const RECOMMENDATION_SCORES: Record<AnalystRecommendation, number> = {
  'Strong Buy': 100,
  'Buy': 85,
  'Buy Gradually': 70,
  'Hold': 50,
  'Wait': 30,
  'Research More': 20,
  'Pass': 10,
  'Reduce': 10,
  'Sell': 0,
};

// Categorize recommendations for sentiment-based agreement calculations
export function getRecommendationCategory(rec: AnalystRecommendation): 'Bullish' | 'Neutral' | 'Bearish' {
  switch (rec) {
    case 'Strong Buy':
    case 'Buy':
    case 'Buy Gradually':
      return 'Bullish';
    case 'Hold':
    case 'Wait':
    case 'Research More':
    case 'Pass':
      return 'Neutral';
    case 'Reduce':
    case 'Sell':
      return 'Bearish';
  }
}

/**
 * Calculates the overall consensus score as a weighted average of analyst scores
 */
export function calculateConsensus(analysts: AnalystEvaluation[]): number {
  if (analysts.length === 0) return 0;
  
  // Weight analysts by their confidence score
  let totalScore = 0;
  let totalWeight = 0;

  analysts.forEach(a => {
    const score = RECOMMENDATION_SCORES[a.recommendation];
    const weight = a.confidenceScore / 100;
    totalScore += score * weight;
    totalWeight += weight;
  });

  if (totalWeight === 0) return 50; // default middle-ground
  return Math.round(totalScore / totalWeight);
}

/**
 * Calculates the agreement level based on major sentiment alignments (Bullish vs Neutral vs Bearish)
 */
export function calculateAgreement(analysts: AnalystEvaluation[]): number {
  if (analysts.length === 0) return 0;

  const categories = analysts.map(a => getRecommendationCategory(a.recommendation));
  const counts = { Bullish: 0, Neutral: 0, Bearish: 0 };
  
  categories.forEach(cat => {
    counts[cat]++;
  });

  const maxCount = Math.max(counts.Bullish, counts.Neutral, counts.Bearish);
  return Math.round((maxCount / analysts.length) * 100);
}

/**
 * Maps consensus scores back to a clear Committee-wide recommendation label
 */
export function getFinalRecommendationFromScore(score: number): AnalystRecommendation {
  if (score >= 90) return 'Strong Buy';
  if (score >= 75) return 'Buy';
  if (score >= 60) return 'Buy Gradually';
  if (score >= 45) return 'Hold';
  if (score >= 30) return 'Wait';
  if (score >= 20) return 'Research More';
  if (score >= 10) return 'Reduce';
  return 'Sell';
}

/**
 * Calculates the final committee-level confidence from individual scores
 */
export function calculateCommitteeConfidence(analysts: AnalystEvaluation[]): CommitteeConfidenceLevel {
  if (analysts.length === 0) return 'Medium';
  
  const avgScore = analysts.reduce((acc, cur) => acc + cur.confidenceScore, 0) / analysts.length;
  
  if (avgScore >= 80) return 'Very High';
  if (avgScore >= 60) return 'High';
  if (avgScore >= 40) return 'Medium';
  return 'Low';
}

/**
 * Summarizes the majority opinion of the committee
 */
export function buildMajorityOpinion(analysts: AnalystEvaluation[]): string {
  if (analysts.length === 0) return 'No consensus opinion compiled.';

  // Group by category
  const bullish = analysts.filter(a => getRecommendationCategory(a.recommendation) === 'Bullish');
  const neutral = analysts.filter(a => getRecommendationCategory(a.recommendation) === 'Neutral');
  const bearish = analysts.filter(a => getRecommendationCategory(a.recommendation) === 'Bearish');

  const maxCount = Math.max(bullish.length, neutral.length, bearish.length);

  if (maxCount === bullish.length && bullish.length > 0) {
    const leadNames = bullish.slice(0, 2).map(a => a.name).join(' and ');
    return `The majority of the committee (${Math.round((bullish.length / analysts.length) * 100)}%), led by the ${leadNames}, maintains a highly optimistic outlook. They focus on positive technical breakouts, robust compliance buffers, and potential recovery triggers that offset macroeconomic friction.`;
  } else if (maxCount === neutral.length && neutral.length > 0) {
    const leadNames = neutral.slice(0, 2).map(a => a.name).join(' and ');
    return `The committee majority (${Math.round((neutral.length / analysts.length) * 100)}%), representing the ${leadNames}, advocates for caution. They advise waiting for regulatory, corporate audit, or macroeconomic confirmations before committing additional long-term capital.`;
  } else {
    const leadNames = bearish.slice(0, 2).map(a => a.name).join(' and ');
    return `The majority of the committee (${Math.round((bearish.length / analysts.length) * 100)}%), including the ${leadNames}, is defensive. They highlight critical concentration risk, elevated leverage profiles, or high commodity inflationary pressures, suggesting capital preservation.`;
  }
}

/**
 * Summarizes the dissenting or alternative minority view in the committee
 */
export function buildMinorityOpinion(analysts: AnalystEvaluation[]): string {
  if (analysts.length === 0) return 'No dissenting opinions recorded.';

  const bullish = analysts.filter(a => getRecommendationCategory(a.recommendation) === 'Bullish');
  const neutral = analysts.filter(a => getRecommendationCategory(a.recommendation) === 'Neutral');
  const bearish = analysts.filter(a => getRecommendationCategory(a.recommendation) === 'Bearish');

  const categories = [
    { label: 'Bullish', list: bullish },
    { label: 'Neutral', list: neutral },
    { label: 'Bearish', list: bearish }
  ];

  // Sort by list length ascending to find the smallest non-empty category
  const activeMinorities = categories
    .filter(c => c.list.length > 0)
    .sort((a, b) => a.list.length - b.list.length);

  if (activeMinorities.length <= 1) {
    return 'The committee stands in near-unanimous agreement, with no significant minority dissents recorded across fundamental, Shariah, or technical domains.';
  }

  const minorityGroup = activeMinorities[0];
  const names = minorityGroup.list.map(a => a.name).join(', ');

  if (minorityGroup.label === 'Bearish') {
    return `A crucial minority perspective from the ${names} highlights key vulnerabilities. They voice concerns over structural leverage ratios, regulatory headwinds, or behavioral biases that are not fully captured by technical momentum.`;
  } else if (minorityGroup.label === 'Bullish') {
    return `Optimistic counterarguments from the ${names} emphasize that high dividend yields, cheap asset pricing relative to book value, and robust Shariah buffers represent an attractive entry point despite elevated macro risks.`;
  } else {
    return `The ${names} suggest holding or waiting as a minority perspective, arguing that while momentum is positive, trading volumes or compliance reviews are still pending validation.`;
  }
}

/**
 * Merges high priority supporting evidence and risks across all analysts
 */
export function mergeAnalystOpinions(analysts: AnalystEvaluation[]): { supportingEvidence: string[]; risks: string[] } {
  const supportSet = new Set<string>();
  const riskSet = new Set<string>();

  // Extract from the top confidence analysts first
  const sorted = [...analysts].sort((a, b) => b.confidenceScore - a.confidenceScore);

  sorted.forEach(a => {
    a.supportingEvidence.slice(0, 2).forEach(item => supportSet.add(`${a.name}: ${item}`));
    a.risks.slice(0, 2).forEach(item => riskSet.add(`${a.name}: ${item}`));
  });

  return {
    supportingEvidence: Array.from(supportSet).slice(0, 6),
    risks: Array.from(riskSet).slice(0, 6),
  };
}
