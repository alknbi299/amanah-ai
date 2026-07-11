/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Alert, AutomationRule, NotificationPreferences, DailyDigest, WeeklyReview, MonitoringStats } from '../types';

export const INITIAL_MOCK_ALERTS: Alert[] = [
  {
    id: 'alt-001',
    type: 'recovery',
    priority: 'critical',
    severity: 'critical',
    title: 'Sovereign Recovery Rating Downgraded for BUA Foods',
    summary: 'BUAFOODS Recovery Intelligence™ score dropped from 84 to 58 due to increased debt-to-equity ratio surpassing the AAOIFI compliance buffer.',
    explanation: 'A sudden capital restructuring at BUAFOODS increased their interest-bearing debt relative to total market capitalization, approaching the 33% maximum regulatory threshold.',
    recommendation: 'Initiate a tactical reduction of 15% holding allocation in the next Investment Committee cycle. Re-evaluate Shariah status immediately.',
    supportingEvidence: 'Financial Statement Q2 2026, Debt/Cap Ratio: 31.8% (up from 24.2%). Tolerance limit is 33.0%.',
    relatedHolding: 'BUAFOODS',
    relatedRecovery: 'BUAFOODS-REC-01',
    relatedCommittee: 'BUA-COMMITTEE-DECISION-98',
    timestamp: '2026-07-06T08:15:00Z',
    readStatus: false,
    actionRequired: true,
    confidence: 96,
  },
  {
    id: 'alt-002',
    type: 'committee',
    priority: 'high',
    severity: 'warning',
    title: 'Committee Verdict Shift: DANGCEM to Neutral Hold',
    summary: 'The Shariah Investment Board has adjusted the conviction rating on Dangote Cement from "Strong Buy" to "Neutral Hold" amid valuation peaks.',
    explanation: 'While DANGCEM remains fundamentally robust and highly purified, the recent price appreciation has lowered its margins of safety below the mandated target hurdle of 12% annual yield.',
    recommendation: 'Halt fresh capital allocation to DANGCEM. Maintain existing units pending full quarterly compliance reviews.',
    supportingEvidence: 'Investment Committee Minutes (Session 114), Fair Value calculated at ₦1,010. Current Price: ₦1,020.',
    relatedHolding: 'DANGCEM',
    relatedCommittee: 'DANGCEM-SESSION-114',
    timestamp: '2026-07-05T14:20:00Z',
    readStatus: false,
    actionRequired: true,
    confidence: 92,
  },
  {
    id: 'alt-003',
    type: 'risk',
    priority: 'high',
    severity: 'warning',
    title: 'Portfolio Concentration Limit Exceeded',
    summary: 'Your active exposure to the industrial sector has reached 38.5%, violating the 35% default risk threshold.',
    explanation: 'The recent appreciation of DANGCEM has naturally inflated its weight within your primary Shariah growth portfolio, leading to sector concentration risk.',
    recommendation: 'Reallocate ₦1,250,000 from industrial holdings to liquid assets or consumer staples like JAIZBANK to re-establish balanced diversification.',
    supportingEvidence: 'Active Portfolio Allocation Ledger, Industrial Sector weight: 38.5% (Max Target: 35.0%).',
    relatedPortfolio: 'Main Sovereign Growth Pool',
    timestamp: '2026-07-05T09:00:00Z',
    readStatus: false,
    actionRequired: true,
    confidence: 99,
  },
  {
    id: 'alt-004',
    type: 'dividend',
    priority: 'medium',
    severity: 'success',
    title: 'Purified Dividend Declared: MTNN Q2',
    summary: 'MTN Nigeria announced a gross dividend of ₦5.50 per share, with an audited Shariah purification ratio of 1.45%.',
    explanation: 'Pursuant to AAOIFI Rule 27, a fraction of 1.45% of the total payout must be purified (donated to charitable endeavors) due to non-compliant interest income components within parent telecom reserves.',
    recommendation: 'Proceed with dividend claim. On receipt of ₦275,000, allocate ₦3,987.50 to approved civic/charity partners to complete purification.',
    supportingEvidence: 'MTNN Corporate Filing Q2, audited by Sovereign Shariah Advisors.',
    relatedHolding: 'MTNN',
    timestamp: '2026-07-04T16:30:00Z',
    readStatus: true,
    actionRequired: false,
    confidence: 100,
  },
  {
    id: 'alt-005',
    type: 'import',
    priority: 'low',
    severity: 'success',
    title: 'Sovereign Ledger Ingestion Completed',
    summary: 'Successfully processed and merged 3 holding records via the CSV Secure Sandbox.',
    explanation: 'All imported holding lines were cross-referenced with Shariah purification indices. Average buy costs have been recalculated successfully.',
    recommendation: 'No further action required. Monitor compliance trends in the Portfolio Workspace.',
    supportingEvidence: 'Import Ingestion Report ID: rpt-imp-001.',
    timestamp: '2026-07-03T11:45:00Z',
    readStatus: true,
    actionRequired: false,
    confidence: 100,
  },
  {
    id: 'alt-006',
    type: 'signal',
    priority: 'medium',
    severity: 'info',
    title: 'Fresh Bullish Signal: JAIZBANK Momentum',
    summary: 'A strong bullish technical momentum detected on Jaiz Bank, backed by robust liquidity inflows.',
    explanation: 'The daily relative strength index (RSI) crossed above 62, indicating strong buying momentum. Volume is 45% above the 20-day moving average.',
    recommendation: 'Consider JAIZBANK as a strategic asset for excess cash deployment. High compliance, low purifying requirements.',
    supportingEvidence: 'Market Intelligence Signals Core, RSI(14) = 62.4, Volume = 15.2M shares.',
    relatedHolding: 'JAIZBANK',
    relatedSignals: ['SIG-JAIZ-009'],
    timestamp: '2026-07-03T08:00:00Z',
    readStatus: true,
    actionRequired: false,
    confidence: 85,
  }
];

export const INITIAL_MOCK_RULES: AutomationRule[] = [
  {
    id: 'rul-001',
    name: 'Critical Shariah Alert Trigger',
    type: 'risk',
    description: 'Trigger immediate high-severity alert when any held asset exceeds Shariah non-compliant debt limits (>33% of Market Cap).',
    enabled: true,
    lastTriggered: '2026-07-06T08:15:00Z',
    triggerCount: 4,
    status: 'active'
  },
  {
    id: 'rul-002',
    name: 'Committee Decision Monitor',
    type: 'committee',
    description: 'Monitor Investment Committee sessions and trigger an alert if a rating moves to "SELL" or "UNDER REVIEW".',
    enabled: true,
    lastTriggered: '2026-07-05T14:20:00Z',
    triggerCount: 12,
    status: 'active'
  },
  {
    id: 'rul-050',
    name: 'Recovery Intelligence™ Tracker',
    type: 'recovery',
    description: 'Notify when Recovery Intelligence rating changes significantly (>15 points) on any portfolio asset.',
    enabled: true,
    lastTriggered: '2026-07-06T08:15:00Z',
    triggerCount: 8,
    status: 'active'
  },
  {
    id: 'rul-003',
    name: 'Concentration Risk Auditor',
    type: 'risk',
    description: 'Audit portfolio sector allocation and trigger warnings when any sector exceeds 35% exposure.',
    enabled: true,
    lastTriggered: '2026-07-05T09:00:00Z',
    triggerCount: 3,
    status: 'active'
  },
  {
    id: 'rul-004',
    name: 'Purified Dividend Calculator',
    type: 'dividend',
    description: 'Trigger actionable alert with purification metrics when any portfolio company announces a dividend.',
    enabled: true,
    lastTriggered: '2026-07-04T16:30:00Z',
    triggerCount: 19,
    status: 'active'
  },
  {
    id: 'rul-005',
    name: 'Market Signal Scanner',
    type: 'signal',
    description: 'Notify when high-probability bullish or breakout signals are generated on any watchlist asset.',
    enabled: false,
    lastTriggered: '2026-07-03T08:00:00Z',
    triggerCount: 42,
    status: 'paused'
  },
  {
    id: 'rul-006',
    name: 'Data Quality & Ingestion Auditor',
    type: 'data_quality',
    description: 'Verify accuracy and confidence on external data feeds, flag high discrepancy ratios.',
    enabled: true,
    triggerCount: 0,
    status: 'active'
  }
];

export const DEFAULT_PREFERENCES: NotificationPreferences = {
  inApp: true,
  email: false,
  push: false,
  dailyDigest: true,
  weeklySummary: true,
  criticalOnly: false,
  quietHoursEnabled: true,
  quietHoursStart: '22:00',
  quietHoursEnd: '07:00',
  timezone: 'Africa/Lagos'
};

export const MOCK_DAILY_DIGESTS: DailyDigest[] = [
  {
    id: 'dig-001',
    date: '2026-07-06',
    portfolioSummary: 'The sovereign portfolio remains highly stable, with overall Shariah purity sitting at 98.4%. Total capital valuation stands at ₦24,850,000.',
    recoveryChanges: [
      {
        holding: 'BUAFOODS',
        oldScore: 84,
        newScore: 58,
        reason: 'Increased debt levels reported in Q2 financial filings.'
      }
    ],
    committeeChanges: [
      {
        holding: 'DANGCEM',
        oldVerdict: 'Strong Buy',
        newVerdict: 'Neutral Hold',
        decisionId: 'DEC-094'
      }
    ],
    newSignals: [
      {
        holding: 'JAIZBANK',
        signalType: 'RSI Breakout',
        direction: 'BULLISH'
      }
    ],
    topOpportunities: [
      'JAIZBANK (95% Shariah score, technical breakout imminent)',
      'MTNN (High dividend yield, stable purification ratio)'
    ],
    upcomingEvents: [
      'Jaiz Bank AGM - 2026-07-12',
      'Islamic Committee Quarterly Purification Review - 2026-07-15'
    ],
    suggestedActions: [
      'Review BUAFOODS exposure following the Shariah rating downgrade.',
      'Allocate ₦250,000 cash balance into high-grade compliant assets.'
    ]
  }
];

export const MOCK_WEEKLY_REVIEWS: WeeklyReview[] = [
  {
    id: 'rev-001',
    startDate: '2026-06-29',
    endDate: '2026-07-05',
    portfolioPerformance: 'Your capital grew by 1.85% (₦452,000) over the course of the week, driven by strong dividend payouts and JAIZBANK appreciation.',
    recoveryTrends: 'Average Recovery Intelligence™ score remained highly robust at 78/100, though BUAFOODS showed significant downward momentum towards the weekend.',
    committeeChangesCount: 2,
    allocationChanges: 'Rebalanced ₦1,000,000 from cash positions into MTNN dividend pool.',
    lessons: [
      'Maintain clear compliance buffers: Tracking the debt-to-equity ratio daily avoids sudden forced liquidations.',
      'Diversification yields consistency: Over-concentration in industrial assets slightly lagged the broader market index.'
    ],
    upcomingRisks: [
      'Regulatory shifts in interest ceilings could impact non-financial banks.',
      'Industrial sector concentration sits close to risk limits.'
    ],
    opportunities: [
      'Expanding into retail Shariah consumer staples via BUAFOODS rebalance.',
      'Liquidity reserves on stand-by for Jaiz Bank subscription options.'
    ]
  }
];

export const MOCK_MONITORING_STATS: MonitoringStats = {
  activeRulesCount: 6,
  recentAlertsCount: 3,
  processingQueueSize: 0,
  ruleHealthPercent: 98.7,
  alertsBySeverity: {
    critical: 1,
    warning: 2,
    info: 1,
    success: 2
  },
  totalTriggerCount: 88
};
