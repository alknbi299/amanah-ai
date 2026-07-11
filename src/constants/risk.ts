/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RiskPreference } from '../types/user.types';

export const RISK_PREFERENCES: RiskPreference[] = [
  'Conservative',
  'Moderate',
  'Aggressive',
  'Ethical-Growth',
];

export const RISK_PROFILES = {
  Conservative: {
    maxDebtRatio: 25, // Under 25% (standard is 33%)
    maxHoldingAllocation: 20, // max 20% in any single asset
    description: 'Highly cautious approach. Prefers ultra-low debt leverage and diversified defensive sectors like agriculture.',
  },
  Moderate: {
    maxDebtRatio: 30,
    maxHoldingAllocation: 30,
    description: 'Balanced approach. Standard Shariah ratios with reasonable sector concentration.',
  },
  Aggressive: {
    maxDebtRatio: 33,
    maxHoldingAllocation: 50,
    description: 'Growth-oriented approach. Fully accepts standard AAOIFI 33% debt limits, prioritizing higher alpha stocks.',
  },
  'Ethical-Growth': {
    maxDebtRatio: 33,
    maxHoldingAllocation: 40,
    description: 'Amanah default: Focuses on high-growth Halal-certified companies with positive ESG and community impacts.',
  },
} as const;
