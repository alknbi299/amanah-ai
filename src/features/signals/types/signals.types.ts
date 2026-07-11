/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SignalCategory =
  | 'Fundamental'
  | 'Technical'
  | 'Portfolio'
  | 'News'
  | 'Corporate Actions'
  | 'Valuation'
  | 'Macro'
  | 'Risk'
  | 'Shariah'
  | 'Market'
  | 'Sector'
  | 'Liquidity'
  | 'Dividend'
  | 'Growth'
  | 'Momentum'
  | 'Quality';

export type SignalType = 'Positive' | 'Negative' | 'Neutral';

export type SignalStatus =
  | 'Positive'
  | 'Negative'
  | 'Neutral'
  | 'Emerging'
  | 'Weakening'
  | 'Inactive'
  | 'Expired';

export type SignalStrength =
  | 'Very Strong'
  | 'Strong'
  | 'Moderate'
  | 'Weak'
  | 'Very Weak'
  | 'Unknown';

export type SignalSourceType =
  | 'Quarterly Report'
  | 'Annual Report'
  | 'Corporate Filing'
  | 'NGX Announcement'
  | 'Company Announcement'
  | 'News'
  | 'Price Action'
  | 'Volume'
  | 'Portfolio Analysis'
  | 'Future AI'
  | 'Future APIs';

export type SignalImportance = 'Critical' | 'High' | 'Medium' | 'Low';

export type SignalTrend = 'Improving' | 'Stable' | 'Declining';

export interface SignalHistoryItem {
  timestamp: number;
  status: SignalStatus;
  strength: SignalStrength;
  value?: string;
  reason?: string;
}

export interface SignalRelationship {
  targetSignalId: string;
  relationType: 'supports' | 'reduces' | 'reinforces' | 'opposes';
  description: string;
}

export interface SignalObject {
  id: string;
  stockId: string; // Ticker e.g. "DANGCEM" or "PORTFOLIO"
  signalName: string;
  signalCategory: SignalCategory;
  signalType: SignalType;
  status: SignalStatus;
  strength: SignalStrength;
  weight: number; // 0.0 to 1.0
  confidence: 'Low' | 'Medium' | 'High' | 'Very High';
  summary: string;
  description: string;
  positiveImpact: string;
  negativeImpact: string;
  evidence: string[];
  source: string;
  sourceType: SignalSourceType;
  timestamp: number;
  expiryDate: number;
  importance: SignalImportance;
  trend: SignalTrend;
  historicalValues: SignalHistoryItem[];
  tags: string[];
  isActive: boolean;
  futureReasoningFields: Record<string, any>;
  lastUpdated: number;
  relationships: SignalRelationship[];
}

export interface SignalScoreCard {
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
  signalBalance: number; // positiveCount - negativeCount
  averageStrengthScore: number; // 0-100 normalized
  averageConfidenceScore: number; // 0-100 normalized
  trendDirection: 'Improving' | 'Stable' | 'Declining';
  signalDensity: number; // count of active signals
  signalFreshness: string; // relative description e.g., "Very Fresh (Updated 1h ago)"
}
