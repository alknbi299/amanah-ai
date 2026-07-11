/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AlertType =
  | 'portfolio'
  | 'recovery'
  | 'committee'
  | 'signal'
  | 'risk'
  | 'capital'
  | 'watchlist'
  | 'dividend'
  | 'corporate_action'
  | 'data_quality'
  | 'import'
  | 'system';

export type AlertPriority = 'low' | 'medium' | 'high' | 'critical';
export type AlertSeverity = 'info' | 'warning' | 'critical' | 'success';

export interface Alert {
  id: string;
  type: AlertType;
  priority: AlertPriority;
  severity: AlertSeverity;
  title: string;
  summary: string;
  explanation: string;
  recommendation: string;
  supportingEvidence: string;
  relatedPortfolio?: string;
  relatedHolding?: string; // e.g. "DANGCEM"
  relatedSignals?: string[];
  relatedRecovery?: string;
  relatedCommittee?: string;
  relatedKnowledge?: string;
  timestamp: string; // ISO String
  readStatus: boolean;
  actionRequired: boolean;
  expiry?: string; // ISO String
  confidence: number; // 0 to 100
}

export interface AutomationRule {
  id: string;
  name: string;
  type: AlertType;
  description: string;
  enabled: boolean;
  lastTriggered?: string;
  triggerCount: number;
  status: 'active' | 'paused' | 'error';
}

export interface NotificationPreferences {
  inApp: boolean;
  email: boolean;
  push: boolean;
  dailyDigest: boolean;
  weeklySummary: boolean;
  criticalOnly: boolean;
  quietHoursEnabled: boolean;
  quietHoursStart: string; // "22:00"
  quietHoursEnd: string; // "07:00"
  timezone: string;
}

export interface DailyDigest {
  id: string;
  date: string;
  portfolioSummary: string;
  recoveryChanges: Array<{ holding: string; oldScore: number; newScore: number; reason: string }>;
  committeeChanges: Array<{ holding: string; oldVerdict: string; newVerdict: string; decisionId: string }>;
  newSignals: Array<{ holding: string; signalType: string; direction: string }>;
  topOpportunities: string[];
  upcomingEvents: string[];
  suggestedActions: string[];
}

export interface WeeklyReview {
  id: string;
  startDate: string;
  endDate: string;
  portfolioPerformance: string;
  recoveryTrends: string;
  committeeChangesCount: number;
  allocationChanges: string;
  lessons: string[];
  upcomingRisks: string[];
  opportunities: string[];
}

export interface MonitoringStats {
  activeRulesCount: number;
  recentAlertsCount: number;
  processingQueueSize: number;
  ruleHealthPercent: number;
  alertsBySeverity: Record<AlertSeverity, number>;
  totalTriggerCount: number;
}
