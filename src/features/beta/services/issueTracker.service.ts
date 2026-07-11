/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeedbackItem, IssueStatus } from '../types';
import { feedbackService } from './feedback.service';

export const issueTrackerService = {
  getIssues: (): FeedbackItem[] => {
    return feedbackService.getFeedback();
  },

  getIssuesByStatus: (status: IssueStatus): FeedbackItem[] => {
    const list = feedbackService.getFeedback();
    return list.filter(item => item.status === status);
  },

  transitionStatus: (id: string, newStatus: IssueStatus): FeedbackItem[] => {
    return feedbackService.updateStatus(id, newStatus);
  }
};
