/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AnalystRecommendation =
  | 'Strong Buy'
  | 'Buy'
  | 'Buy Gradually'
  | 'Hold'
  | 'Wait'
  | 'Reduce'
  | 'Sell'
  | 'Research More'
  | 'Pass';

export type CommitteeConfidenceLevel = 'Low' | 'Medium' | 'High' | 'Very High';

export interface AnalystEvaluation {
  id: string; // e.g., 'portfolio-manager'
  name: string;
  responsibility: string;
  description: string;
  evaluationSummary: string;
  recommendation: AnalystRecommendation;
  confidence: CommitteeConfidenceLevel;
  confidenceScore: number; // 0-100 numerical representation
  supportingEvidence: string[];
  counterEvidence: string[];
  risks: string[];
  relatedSignals: string[]; // related signal IDs
  relatedRecovery: string[]; // related recovery indicator IDs
  relatedKnowledge: string[]; // related knowledge event IDs (e.g. "KE-001")
  lastUpdated: number;
}

export interface CommitteeResult {
  stockId: string; // Ticker code e.g. "DANGCEM"
  finalRecommendation: AnalystRecommendation;
  consensusScore: number; // 0-100
  committeeConfidence: CommitteeConfidenceLevel;
  majorityOpinion: string;
  minorityOpinion: string;
  agreementPercentage: number; // percentage of agreement
  summary: string;
  keyReasons: string[];
  risks: string[];
  reviewDate: string;
  lastUpdated: number;
}

export interface CommitteeHistoryItem {
  id: string;
  stockId: string;
  timestamp: number;
  previousRecommendation: AnalystRecommendation;
  currentRecommendation: AnalystRecommendation;
  whatChanged: string;
  whyItChanged: string;
  confidenceTrend: 'improving' | 'stable' | 'declining';
  consensusScore: number;
}

export interface BehaviouralInsight {
  id: string;
  title: string;
  description: string;
  category: 'strength' | 'weakness' | 'bias' | 'educational';
  impactLevel: 'Low' | 'Medium' | 'High';
  remedyAction: string;
}

export interface BehaviouralCoachReport {
  overallAssessment: string;
  dominantBiases: string[];
  strengths: string[];
  avoidanceRecommendations: string[];
  insights: BehaviouralInsight[];
}

export interface CommitteeDashboardStats {
  highestConvictionIdeas: { stockId: string; score: number; recommendation: AnalystRecommendation }[];
  largestDisagreements: { stockId: string; agreement: number; spread: string }[];
  strongestBuyConsensus: { stockId: string; agreement: number }[];
  highestRiskHoldings: { stockId: string; riskScore: number; mainRisk: string }[];
  reviewQueue: { stockId: string; reason: string; priority: 'Critical' | 'High' | 'Medium' | 'Low' }[];
  upcomingReviews: { stockId: string; date: string; type: string }[];
}
