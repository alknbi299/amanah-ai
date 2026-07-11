/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type FeedbackType = 'bug_report' | 'feature_request' | 'improvement' | 'general' | 'praise' | 'question';

export type IssueStatus = 'Open' | 'In Progress' | 'Resolved' | 'Closed' | 'Deferred';

export type FeedbackPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export interface FeedbackItem {
  id: string;
  title: string;
  description: string;
  category: FeedbackType;
  priority: FeedbackPriority;
  screenshotUrl?: string; // or placeholder
  deviceInfo: string;
  appVersion: string;
  timestamp: string;
  status: IssueStatus;
  
  // Bug specific fields
  stepsToReproduce?: string;
  expectedBehavior?: string;
  actualBehavior?: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  attachmentsPlaceholder?: string[];

  // Feature specific fields
  problemSolved?: string;
  expectedBenefit?: string;
}

export interface BetaSettings {
  joinBeta: boolean;
  leaveBeta: boolean;
  shareDiagnostics: boolean;
  shareAnonymousUsage: boolean;
  receiveBetaUpdates: boolean;
  receiveExperimentalFeatures: boolean;
}

export interface ChangelogItem {
  version: string;
  date: string;
  newFeatures: string[];
  improvements: string[];
  bugFixes: string[];
  knownIssues: string[];
  upcomingFeatures: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'onboarding' | 'import' | 'recovery' | 'committee' | 'copilot' | 'general';
}

export interface OnboardingState {
  completed: boolean;
  currentStep: number;
}
