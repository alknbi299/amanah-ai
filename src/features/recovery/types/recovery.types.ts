/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject } from '../../signals/types/signals.types';

export type RecoveryStage =
  | 'Strong Downtrend'
  | 'Weak Downtrend'
  | 'Possible Bottom Formation'
  | 'Early Recovery'
  | 'Confirmed Recovery'
  | 'Strong Uptrend'
  | 'Unknown';

export type RecoveryStrength =
  | 'Very Strong'
  | 'Strong'
  | 'Moderate'
  | 'Weak'
  | 'Very Weak'
  | 'Unknown';

export type RecoveryTrend = 'Improving' | 'Stable' | 'Declining';

export type RecoveryConfidence = 'Low' | 'Medium' | 'High' | 'Very High';

export interface RecoveryHistoryItem {
  timestamp: number;
  score: number;
  probability: number;
  stage: RecoveryStage;
  confidence: RecoveryConfidence;
  reason?: string;
}

export interface RecoverySignalSnapshot {
  signalId: string;
  name: string;
  type: 'Positive' | 'Negative' | 'Neutral';
  strength: string;
  category: string;
}

export interface RecoveryObject {
  stockId: string; // Ticker e.g. "MTNN", "DANGCEM"
  recoveryScore: number; // 0 - 100
  recoveryProbability: number; // 0 - 100
  confidence: RecoveryConfidence;
  recoveryStage: RecoveryStage;
  recoveryStrength: RecoveryStrength;
  recoveryTrend: RecoveryTrend;
  positiveSignalsCount: number;
  negativeSignalsCount: number;
  evidenceSummary: string;
  supportingEvidence: string[];
  counterEvidence: string[];
  missingInformation: string[];
  riskSummary: string;
  reviewDate: number; // Expiry or corporate action target epoch
  signalSnapshot: RecoverySignalSnapshot[];
  historicalRecovery: RecoveryHistoryItem[];
  lastUpdated: number;
  futureAINotes?: string;
  categoryScores: {
    Fundamental: number;
    Technical: number;
    News: number;
    Portfolio: number;
    Valuation: number;
    Macro: number;
    Risk: number;
  };
}
