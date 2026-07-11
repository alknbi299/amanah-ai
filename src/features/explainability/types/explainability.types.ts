/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ExplanationType =
  | 'Portfolio Explanation'
  | 'Holding Explanation'
  | 'Decision Explanation'
  | 'Recovery Explanation'
  | 'Signal Explanation'
  | 'Valuation Explanation'
  | 'Risk Explanation'
  | 'Shariah Explanation'
  | 'News Explanation';

export type ExplanationConfidence = 'Low' | 'Medium' | 'High' | 'Very High';

export interface EvidenceSource {
  id: string;
  title: string;
  description: string;
  sourceType: 'Regulatory Filing' | 'Audit Report' | 'Technical Telemetry' | 'Macro Policy' | 'Shariah Board Minute' | 'Press Release';
  date: number; // timestamp
  confidence: ExplanationConfidence;
  linkedSignals: string[]; // signal IDs
  citationPlaceholder?: string; // e.g. "SEC Form 10-Q SEC-2026-X"
}

export interface ThesisItem {
  title: string;
  points: string[];
  confidence: ExplanationConfidence;
  evidenceSourceIds: string[];
}

export interface HoldingTheses {
  stockId: string;
  bullThesis: ThesisItem;
  bearThesis: ThesisItem;
  neutralThesis: ThesisItem;
}

export interface ExplanationHistoryItem {
  timestamp: number;
  previousState: string;
  currentState: string;
  reasons: string[];
  triggeredBy: string;
}

export interface ExplanationObject {
  id: string;
  entityType: ExplanationType;
  entityId: string; // Ticker symbol, Signal ID, Decision ID, or "PORTFOLIO"
  title: string;
  summary: string;
  detailedExplanation: string;
  supportingEvidence: string[];
  counterEvidence: string[];
  assumptions: string[];
  missingInformation: string[];
  risks: string[];
  confidence: ExplanationConfidence;
  evidenceSources: EvidenceSource[];
  signalReferences: string[]; // Associated signal IDs
  lastUpdated: number;
  reviewDate: number;
  version: string;
  history: ExplanationHistoryItem[];
}
