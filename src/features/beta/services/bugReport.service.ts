/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeedbackItem, FeedbackPriority } from '../types';
import { feedbackService } from './feedback.service';

export interface BugReportInput {
  title: string;
  description: string;
  stepsToReproduce: string;
  expectedBehavior: string;
  actualBehavior: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  priority?: FeedbackPriority;
  deviceInfo: string;
  appVersion: string;
}

export const bugReportService = {
  submitBug: (input: BugReportInput): FeedbackItem => {
    // Maps severity to priority
    const priorityMap: Record<string, FeedbackPriority> = {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      critical: 'Critical'
    };

    return feedbackService.submitFeedback({
      title: input.title,
      description: input.description,
      category: 'bug_report',
      priority: input.priority || priorityMap[input.severity],
      deviceInfo: input.deviceInfo,
      appVersion: input.appVersion,
      stepsToReproduce: input.stepsToReproduce,
      expectedBehavior: input.expectedBehavior,
      actualBehavior: input.actualBehavior,
      severity: input.severity,
      attachmentsPlaceholder: []
    });
  }
};
