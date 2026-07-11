/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type KnowledgeEventType = 
  | 'Signal Triggered'
  | 'Recovery Updated'
  | 'Decision Vector Shifted'
  | 'Portfolio Allocation Adjusted'
  | 'Corporate Action Logged'
  | 'Watchlist Event'
  | 'Thesis Modified'
  | 'Lessons Identified';

export type KnowledgeEntityType =
  | 'Stock'
  | 'Portfolio'
  | 'Signal'
  | 'Decision'
  | 'Recovery'
  | 'General';

export type RelationshipType =
  | 'supports'
  | 'contradicts'
  | 'causedBy'
  | 'improves'
  | 'reduces'
  | 'dependsOn'
  | 'triggeredBy'
  | 'relatedTo'
  | 'linkedTo';

export type EventImportance = 'Low' | 'Medium' | 'High' | 'Critical';
export type KnowledgeConfidence = 'Low' | 'Medium' | 'High' | 'Very High';

export interface KnowledgeRelationship {
  sourceId: string; // Event ID or entity ID
  targetId: string; // Event ID or entity ID
  relationship: RelationshipType;
  description: string;
}

export interface KnowledgeEvent {
  id: string;
  eventType: KnowledgeEventType;
  entityType: KnowledgeEntityType;
  entityId: string; // e.g., "DANGCEM", "PORTFOLIO", "SIG-001"
  timestamp: number;
  title: string;
  summary: string;
  details: string;
  source: string;
  importance: EventImportance;
  confidence: KnowledgeConfidence;
  relatedSignals?: string[];
  relatedRecovery?: string[];
  relatedDecision?: string[];
  relatedPortfolio?: string[];
  relatedNews?: string[];
  relatedCorporateActions?: string[];
  tags: string[];
  createdBy: string; // e.g., "Sensory Ingestion Engine", "Explainability System", "ACE Board Admin"
  futureReferences?: string[]; // Citation hooks for Sprint 10 AI Agents
}

export interface ConvictionHistoryPoint {
  timestamp: number;
  stockId: string;
  convictionScore: number; // 0 - 100%
  confidenceScore: number; // 0 - 100%
  recoveryScore: number; // 0 - 100%
  decisionScore: number; // 0 - 100%
}

export interface ThesisHistoryVersion {
  id: string;
  stockId: string;
  timestamp: number;
  version: string;
  bullPoints: string[];
  bearPoints: string[];
  neutralPoints: string[];
  modifiedReason: string;
}

export interface LessonItem {
  id: string;
  title: string;
  description: string;
  category: 'Prudence' | 'Timing' | 'Diversification' | 'Compliance' | 'Analysis';
  timestamp: number;
  associatedEntityId?: string;
  lessonsLearned: string[];
  recommendationToAvoid: string;
}
