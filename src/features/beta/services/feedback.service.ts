/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeedbackItem, FeedbackType, FeedbackPriority } from '../types';
import { categorizeFeedback, prioritizeFeedback, generateIssueId } from '../utils';

const KEY = 'amanah_beta_feedback';

const INITIAL_FEEDBACK: FeedbackItem[] = [
  {
    id: 'AMN-BUG-348',
    title: 'Purified dividend calculation rounds prematurely',
    description: 'When viewing the portfolio workspace, the total purified dividend yields display as 2.45% but standard spreadsheet export shows 2.4485%. This causes 1 cent discrepancies.',
    category: 'bug_report',
    priority: 'Medium',
    deviceInfo: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/124.0.0.0',
    appVersion: '1.18.0-beta',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    status: 'In Progress',
    stepsToReproduce: '1. Import CSV file\n2. Open Portfolio Workspace\n3. Match yield against spreadsheet export.',
    expectedBehavior: 'Value should round to 4 decimal places for audit trails.',
    actualBehavior: 'Value rounds to 2 decimal places.',
    severity: 'medium'
  },
  {
    id: 'AMN-FTR-194',
    title: 'Add support for direct AAOIFI rules custom overrides',
    description: 'We need the ability to toggle or slightly adjust the maximum leverage cap from 33.33% to 30% to fit ultra-conservative internal institutional mandates.',
    category: 'feature_request',
    priority: 'High',
    deviceInfo: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Safari/537.36',
    appVersion: '1.18.0-beta',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Open',
    problemSolved: 'Different Shariah boards utilize conservative deviations from the basic AAOIFI framework.',
    expectedBenefit: 'Increases institutional adaptability and appeal to private endowment boards.'
  },
  {
    id: 'AMN-IMP-482',
    title: 'Make Copilot suggestions collapsible in narrow sidebars',
    description: 'On portrait tablet view, the AI Copilot sidepanel overlaps slightly with the main portfolio metrics cards.',
    category: 'improvement',
    priority: 'Low',
    deviceInfo: 'Mozilla/5.0 (iPad; CPU OS 16_5 like Mac OS X)',
    appVersion: '1.18.0-beta',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    status: 'Resolved',
  },
  {
    id: 'AMN-QST-881',
    title: 'How often are the purified cash ratios updated?',
    description: 'Does the Amanah Intelligence Core sync with active company quarterly filings automatically, or is it compiled on a batch cycle by Shariah auditors?',
    category: 'question',
    priority: 'Low',
    deviceInfo: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X)',
    appVersion: '1.18.0-beta',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    status: 'Closed',
  },
  {
    id: 'AMN-PRZ-902',
    title: 'The Investment Committee Simulator is brilliant!',
    description: 'Having virtual scholars argue the Shariah merits of complex tech company debt leverage ratios is incredibly helpful. It makes our investment preparations much more transparent.',
    category: 'praise',
    priority: 'Low',
    deviceInfo: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_4)',
    appVersion: '1.18.0-beta',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    status: 'Resolved',
  }
];

export const feedbackService = {
  getFeedback: (): FeedbackItem[] => {
    if (typeof window === 'undefined') return INITIAL_FEEDBACK;
    const stored = localStorage.getItem(KEY);
    if (!stored) {
      localStorage.setItem(KEY, JSON.stringify(INITIAL_FEEDBACK));
      return INITIAL_FEEDBACK;
    }
    try {
      return JSON.parse(stored) as FeedbackItem[];
    } catch {
      return INITIAL_FEEDBACK;
    }
  },

  submitFeedback: (item: Omit<FeedbackItem, 'id' | 'timestamp' | 'status'>): FeedbackItem => {
    const list = feedbackService.getFeedback();
    
    // Auto populate fields
    const finalCategory = item.category || categorizeFeedback(item.title, item.description);
    const finalPriority = item.priority || prioritizeFeedback(finalCategory, `${item.title} ${item.description}`);
    const finalId = generateIssueId(finalCategory);

    const newItem: FeedbackItem = {
      ...item,
      id: finalId,
      category: finalCategory,
      priority: finalPriority,
      timestamp: new Date().toISOString(),
      status: 'Open'
    };

    const updated = [newItem, ...list];
    localStorage.setItem(KEY, JSON.stringify(updated));
    return newItem;
  },

  updateStatus: (id: string, status: FeedbackItem['status']): FeedbackItem[] => {
    const list = feedbackService.getFeedback();
    const updated = list.map(item => item.id === id ? { ...item, status } : item);
    localStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  },

  deleteFeedback: (id: string): FeedbackItem[] => {
    const list = feedbackService.getFeedback();
    const updated = list.filter(item => item.id !== id);
    localStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  },

  resetStore: (): void => {
    localStorage.setItem(KEY, JSON.stringify(INITIAL_FEEDBACK));
  }
};
