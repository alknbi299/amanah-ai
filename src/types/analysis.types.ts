/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RecoveryScoreBreakdown {
  financialHealth: number;
  marketPosition: number;
  industryTailwind: number;
  overallScore: number;
}

export interface InvestmentCommitteeDecision {
  ticker: string;
  consensus: 'Buy' | 'Hold' | 'Sell' | 'Under Review';
  votesFor: number;
  votesAgainst: number;
  argumentsFor: string[];
  argumentsAgainst: string[];
  finalReasoning: string;
}

export interface AnalysisModelInput {
  ticker: string;
  quarterlyReportText?: string;
  includeTechnical?: boolean;
  includeFundamental?: boolean;
}
