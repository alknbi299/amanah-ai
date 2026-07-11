/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeedbackItem, FeedbackPriority } from '../types';
import { feedbackService } from './feedback.service';

export interface FeatureRequestInput {
  title: string;
  description: string;
  problemSolved: string;
  expectedBenefit: string;
  priority: FeedbackPriority;
  deviceInfo: string;
  appVersion: string;
}

export const featureRequestService = {
  submitFeatureRequest: (input: FeatureRequestInput): FeedbackItem => {
    return feedbackService.submitFeedback({
      title: input.title,
      description: input.description,
      category: 'feature_request',
      priority: input.priority,
      deviceInfo: input.deviceInfo,
      appVersion: input.appVersion,
      problemSolved: input.problemSolved,
      expectedBenefit: input.expectedBenefit
    });
  }
};
