/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { BetaSettings, FeedbackItem, FAQItem } from '../types';
import { onboardingService } from '../services/onboarding.service';
import { tourService } from '../services/tour.service';
import { betaService } from '../services/beta.service';
import { feedbackService } from '../services/feedback.service';

interface BetaState {
  onboardingCompleted: boolean;
  onboardingActive: boolean;
  onboardingStep: number;
  
  tourActive: boolean;
  tourStep: number;
  tourCompleted: boolean;

  settings: BetaSettings;
  feedbackList: FeedbackItem[];
  
  setOnboardingCompleted: (completed: boolean) => void;
  setOnboardingActive: (active: boolean) => void;
  setOnboardingStep: (step: number) => void;
  
  setTourActive: (active: boolean) => void;
  setTourStep: (step: number) => void;
  setTourCompleted: (completed: boolean) => void;
  
  updateSettings: (settings: Partial<BetaSettings>) => void;
  submitFeedback: (item: Omit<FeedbackItem, 'id' | 'timestamp' | 'status'>) => void;
  updateFeedbackStatus: (id: string, status: FeedbackItem['status']) => void;
  deleteFeedbackItem: (id: string) => void;
  resetFeedbackStore: () => void;
}

export const useBetaStore = create<BetaState>((set) => ({
  onboardingCompleted: onboardingService.isCompleted(),
  onboardingActive: !onboardingService.isCompleted(),
  onboardingStep: 0,

  tourActive: false,
  tourStep: 0,
  tourCompleted: tourService.isCompleted(),

  settings: betaService.getSettings(),
  feedbackList: feedbackService.getFeedback(),

  setOnboardingCompleted: (completed) => {
    onboardingService.setCompleted(completed);
    set({ onboardingCompleted: completed, onboardingActive: !completed });
  },

  setOnboardingActive: (active) => {
    set({ onboardingActive: active });
  },

  setOnboardingStep: (step) => {
    set({ onboardingStep: step });
  },

  setTourActive: (active) => {
    set({ tourActive: active });
  },

  setTourStep: (step) => {
    set({ tourStep: step });
  },

  setTourCompleted: (completed) => {
    tourService.setCompleted(completed);
    set({ tourCompleted: completed });
  },

  updateSettings: (newSettings) => {
    const updated = betaService.updateSettings(newSettings);
    set({ settings: updated });
  },

  submitFeedback: (item) => {
    feedbackService.submitFeedback(item);
    set({ feedbackList: feedbackService.getFeedback() });
  },

  updateFeedbackStatus: (id, status) => {
    feedbackService.updateStatus(id, status);
    set({ feedbackList: feedbackService.getFeedback() });
  },

  deleteFeedbackItem: (id) => {
    feedbackService.deleteFeedback(id);
    set({ feedbackList: feedbackService.getFeedback() });
  },

  resetFeedbackStore: () => {
    feedbackService.resetStore();
    set({ feedbackList: feedbackService.getFeedback() });
  }
}));
