/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeedbackType, FeedbackPriority, ChangelogItem } from '../types';

/**
 * Automatically categorizes user feedback based on simple text heuristics
 */
export function categorizeFeedback(title: string, description: string): FeedbackType {
  const text = `${title} ${description}`.toLowerCase();
  
  if (text.includes('crash') || text.includes('error') || text.includes('bug') || text.includes('broken') || text.includes('fail') || text.includes('not working')) {
    return 'bug_report';
  }
  if (text.includes('add') || text.includes('feature') || text.includes('new idea') || text.includes('want to see') || text.includes('integrate')) {
    return 'feature_request';
  }
  if (text.includes('improve') || text.includes('better') || text.includes('faster') || text.includes('optimize') || text.includes('slow')) {
    return 'improvement';
  }
  if (text.includes('great') || text.includes('awesome') || text.includes('love') || text.includes('thanks') || text.includes('amazing')) {
    return 'praise';
  }
  if (text.includes('how') || text.includes('why') || text.includes('question') || text.includes('help') || text.includes('support')) {
    return 'question';
  }
  
  return 'general';
}

/**
 * Recommends priority level based on category and textual descriptors
 */
export function prioritizeFeedback(category: FeedbackType, text: string): FeedbackPriority {
  const content = text.toLowerCase();
  
  if (category === 'bug_report') {
    if (content.includes('crash') || content.includes('data loss') || content.includes('security') || content.includes('exploit') || content.includes('cannot login')) {
      return 'Critical';
    }
    return 'High';
  }
  
  if (category === 'feature_request' || category === 'improvement') {
    if (content.includes('urgent') || content.includes('must have') || content.includes('blocking')) {
      return 'High';
    }
    return 'Medium';
  }
  
  return 'Low';
}

/**
 * Generates structured, readable issue tracking codes
 */
export function generateIssueId(category: FeedbackType): string {
  const prefix = 
    category === 'bug_report' ? 'BUG' :
    category === 'feature_request' ? 'FTR' :
    category === 'improvement' ? 'IMP' :
    category === 'question' ? 'QST' : 'GEN';
  
  const rand = Math.floor(100 + Math.random() * 900);
  return `AMN-${prefix}-${rand}`;
}

/**
 * Mock analytics dispatch for tracking onboarding progress
 */
export function trackOnboarding(step: number, action: 'start' | 'next' | 'skip' | 'complete'): void {
  // Console logging matches Sprint 18 production auditing guidelines
  console.log(`[Amanah Telemetry][ONBOARDING] Step: ${step} | Action: ${action.toUpperCase()}`);
}

/**
 * Aggregates release history and sprint-by-sprint developmental milestones
 */
export function buildReleaseNotes(): ChangelogItem[] {
  return [
    {
      version: '1.19.0-beta',
      date: '2026-07-06',
      newFeatures: [
        'Closed Beta Onboarding wizard with interactive, walkthrough guides',
        'In-App Feedback Center supporting automated bug and idea routing',
        'Telemetry sandbox visualizing simulated tracking events',
        'Help Center loaded with detailed guide sections and FAQ nodes'
      ],
      improvements: [
        'Integrated product tour covering Workspace, Committee and Copilot',
        'Enhanced local storage persistence for user configuration profiles'
      ],
      bugFixes: [
        'Resolved layout jumps in small mobile breakpoints during visual tours'
      ],
      knownIssues: [
        'Diagnostic self-test run triggers a momentary latency report'
      ],
      upcomingFeatures: [
        'Sprint 20 Public Release with permanent Cloud Firestore sync systems'
      ]
    },
    {
      version: '1.18.0-hardening',
      date: '2026-06-25',
      newFeatures: [
        'Sovereign self-test diagnostics suite',
        'Standardized error visualizer containers for network, import, and sync errors',
        'Polished empty views for checklists, workspace holding ledgers, and notifications'
      ],
      improvements: [
        'Optimized core chunk size bundle parameters',
        'Improved dark theme contrast levels for legal disclaimers'
      ],
      bugFixes: [
        'Fixed memory heap allocation growth on rapid tab selection'
      ],
      knownIssues: [],
      upcomingFeatures: []
    },
    {
      version: '1.17.0-alerts',
      date: '2026-06-11',
      newFeatures: [
        'Purification rule engine for critical leverage limits',
        'Background threshold alert listener hooks'
      ],
      improvements: [
        'Reduced ledger sync latency down to 124ms'
      ],
      bugFixes: [],
      knownIssues: [],
      upcomingFeatures: []
    },
    {
      version: '1.0.0-1.16.0-milestones',
      date: '2026-01-05 to 2026-05-28',
      newFeatures: [
        'Portfolio Workspace with Shariah Screening algorithms (AAOIFI guidelines)',
        'Market Intelligence Engine with Purified Dividends trackers',
        'Amanah Intelligence Core & Shariah Decision Engine',
        'Signals Engine with Compliant Momentum Scanners',
        'Recovery Intelligence & Purification Guides',
        'Explainability Engine detailing asset validation logic',
        'Investment Committee simulation modeling group debates',
        'Amanah AI Copilot conversational companion',
        'Capital Allocation Optimizer'
      ],
      improvements: [
        'Integrated layout frameworks styled in Tailwind CSS and Lucide Icons',
        'Zustand store architecture replacing high-overhead react-context models'
      ],
      bugFixes: [
        'Fixed precision bugs on decimal rounding of purified dividend rates'
      ],
      knownIssues: [],
      upcomingFeatures: []
    }
  ];
}
