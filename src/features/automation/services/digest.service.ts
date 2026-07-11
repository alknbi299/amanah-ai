/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DailyDigest, WeeklyReview } from '../types';
import { MOCK_DAILY_DIGESTS, MOCK_WEEKLY_REVIEWS } from '../mock/mockData';

const STORAGE_KEY_DAILY = 'amanah_automation_daily_digests';
const STORAGE_KEY_WEEKLY = 'amanah_automation_weekly_reviews';

export const digestService = {
  getDailyDigests: (): DailyDigest[] => {
    const data = localStorage.getItem(STORAGE_KEY_DAILY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY_DAILY, JSON.stringify(MOCK_DAILY_DIGESTS));
      return MOCK_DAILY_DIGESTS;
    }
    try {
      return JSON.parse(data) as DailyDigest[];
    } catch {
      return MOCK_DAILY_DIGESTS;
    }
  },

  getWeeklyReviews: (): WeeklyReview[] => {
    const data = localStorage.getItem(STORAGE_KEY_WEEKLY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY_WEEKLY, JSON.stringify(MOCK_WEEKLY_REVIEWS));
      return MOCK_WEEKLY_REVIEWS;
    }
    try {
      return JSON.parse(data) as WeeklyReview[];
    } catch {
      return MOCK_WEEKLY_REVIEWS;
    }
  },

  generateDynamicDailyDigest: (portfolioValue: number, purityRatio: number): DailyDigest => {
    const current = digestService.getDailyDigests();
    const newDigest: DailyDigest = {
      id: `dig-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString().slice(0, 10),
      portfolioSummary: `The sovereign portfolio remains highly stable with a calculated purification efficiency of ${purityRatio}%. Total active assets are valued at ₦${portfolioValue.toLocaleString()}.`,
      recoveryChanges: [
        {
          holding: 'MTNN',
          oldScore: 75,
          newScore: 78,
          reason: 'Enhanced free cash flow margins reported in recent audit.'
        }
      ],
      committeeChanges: [],
      newSignals: [
        {
          holding: 'DANGCEM',
          signalType: 'Exponential Moving Average crossover',
          direction: 'BULLISH'
        }
      ],
      topOpportunities: [
        'MTNN (Consistently compliant, low purification ratio)',
        'JAIZBANK (Excellent ethical banking backing, robust asset index)'
      ],
      upcomingEvents: [
        'Weekly Shariah Board Session - Thursday',
        'Zakat & Charitable Allocation Audit - End of Month'
      ],
      suggestedActions: [
        'Review MTNN price ceiling against recent fair value updates.',
        'Rebalance minor cash reserves to retain high-conviction compliant weights.'
      ]
    };

    const updated = [newDigest, ...current];
    localStorage.setItem(STORAGE_KEY_DAILY, JSON.stringify(updated));
    return newDigest;
  },

  generateDynamicWeeklyReview: (): WeeklyReview => {
    const current = digestService.getWeeklyReviews();
    const newReview: WeeklyReview = {
      id: `rev-${Math.random().toString(36).substr(2, 9)}`,
      startDate: new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString().slice(0, 10),
      endDate: new Date().toISOString().slice(0, 10),
      portfolioPerformance: 'Your capital valuation shifted marginally by +1.12%, matching global ethical indexes perfectly.',
      recoveryTrends: 'Active Recovery scores remain stable around 75/100, driven by excellent corporate debt limits governance.',
      committeeChangesCount: 1,
      allocationChanges: 'Rebalanced ₦500,000 from high-volatility reserves to sovereign cash yields.',
      lessons: [
        'Proactive monitoring mitigates structural market concentration risks.',
        'Immediate purification alerts guarantee accurate ethical status at all times.'
      ],
      upcomingRisks: [
        'Overexposure to single industrial nodes remains an active warning.',
        'Interest-bearing ratio variance on auxiliary bank records.'
      ],
      opportunities: [
        'Strategic allocation to low-debt consumer segments.',
        'Accumulating Jaiz Bank units on major volume support lines.'
      ]
    };

    const updated = [newReview, ...current];
    localStorage.setItem(STORAGE_KEY_WEEKLY, JSON.stringify(updated));
    return newReview;
  }
};
