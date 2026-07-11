/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Stock } from '../../../types/stock.types';

export type DecisionType =
  | 'BUY'
  | 'BUY GRADUALLY'
  | 'HOLD'
  | 'WAIT'
  | 'REDUCE'
  | 'SELL'
  | 'RESEARCH MORE'
  | 'UNKNOWN';

export type ConfidenceLevel = 'Low' | 'Medium' | 'High' | 'Very High';

export interface DecisionHistoryItem {
  timestamp: number;
  recommendation: DecisionType;
  reason: string;
}

export interface PortfolioImpactMetrics {
  concentrationImpact: string; // e.g., "Increasing concentration"
  diversificationImpact: string; // e.g., "Improving sector balance"
  sectorExposureChange: string; // e.g., "Increasing exposure to Real Estate"
  dividendImpact: string; // e.g., "Enhances annualized yield by +0.4%"
  riskImpact: string; // e.g., "Neutral risk shift"
}

export interface SuggestedAllocation {
  ticker: string;
  name: string;
  suggestedPercentage: number;
  suggestedAmount: number;
}

export interface InvestmentAllocationModel {
  availableCash: number;
  allocations: SuggestedAllocation[];
  cashReserveAmount: number;
  cashReservePercentage: number;
}

export interface DecisionObject {
  id: string;
  stock: Stock;
  recommendation: DecisionType;
  previousRecommendation: DecisionType;
  confidence: ConfidenceLevel;
  confidenceScore: number; // 0-100
  priority: number; // 1 to N, lower is higher priority
  suggestedAllocation: number; // percentage of cash, e.g., 25%
  suggestedInvestmentAmount: number; // in NGN
  portfolioImpact: PortfolioImpactMetrics;
  summary: string;
  explanation: string;
  positiveEvidence: string[];
  negativeEvidence: string[];
  risks: string[];
  counterarguments: string[];
  catalysts: string[];
  missingInformation: string[];
  assumptions: string[];
  suggestedReviewDate: string; // e.g. "Next Earnings Call (Q3 2026)", "Dividend Date (Sept 2026)"
  lastUpdated: number;
  decisionHistory: DecisionHistoryItem[];
  status: 'ACTIVE' | 'ARCHIVED' | 'PENDING_COMMITTEE';
}
