/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OpportunityRankingItem, DCASchedule, CapitalAllocationObject } from '../types/capital-allocation.types';

export const MOCK_OPPORTUNITIES: OpportunityRankingItem[] = [
  {
    stockId: 'DANGCEM',
    opportunityScore: 92,
    opportunityRank: 1,
    opportunitySummary: 'Premium infrastructure giant with clean balance sheet and substantial structural pricing power. Strong candidate for long-term defensive growth.',
    supportingEvidence: [
      'Industry-leading gross margin above 62%.',
      'Successful sovereign infrastructure contract pipelines backing future production volumes.',
      'Shariah interest-bearing debt ratio is 14.5% (well below the 33% ceiling).',
      'Solid double-bottom support observed at ₦1,010.00.'
    ],
    risks: [
      'Potential energy supply cost inflation (diesel/natural gas sourcing).',
      'Sovereign FX transition friction slowing capital import lines.'
    ],
    committeeConfidence: 'Very High (Agreement: 90%)',
    recoveryConfidence: 'High (No historical friction issues; ₦42B debt write-down audit confirmed clean)'
  },
  {
    stockId: 'MTNN',
    opportunityScore: 84,
    opportunityRank: 2,
    opportunitySummary: 'Dominant telecommunications provider riding Nigeria’s massive mobile broadband expansion. Superb cash-generative operations but near-term FX pressure.',
    supportingEvidence: [
      'Data revenue growth exceeding 38% year-on-year.',
      'Active mobile subscriber base of 78 million driving strong daily cash floats.',
      'Approved Shariah purification ratio under 1.2%.'
    ],
    risks: [
      'Unrealized FX losses due to lease contracts denominated in USD.',
      'Regulatory compliance fine risks under intense consumer protection scrutiny.'
    ],
    committeeConfidence: 'High (Agreement: 80%)',
    recoveryConfidence: 'Medium (Intermittent FX friction under active structural resolution)'
  },
  {
    stockId: 'BUAFOODS',
    opportunityScore: 78,
    opportunityRank: 3,
    opportunitySummary: 'Highly defensive agricultural processing and refined foods manufacturer. Resilient consumer demand buffer against macro inflation cycles.',
    supportingEvidence: [
      'Inelastic demand for sugar refining and pasta products.',
      'Expanding pasta production lines coming online in Q3 2026.',
      'Virtually zero interest-bearing leverage (interest-bearing debt to asset ratio is only 4%).'
    ],
    risks: [
      'Sourcing vulnerability for raw sugar imports from South America.',
      'Inland logistical gridlocks leading to distribution delays.'
    ],
    committeeConfidence: 'High (Agreement: 70%)',
    recoveryConfidence: 'High (Pristine supply chain with minimal external litigations)'
  },
  {
    stockId: 'JAIZBANK',
    opportunityScore: 75,
    opportunityRank: 4,
    opportunitySummary: 'The premier non-interest Shariah bank in the region. Rapid asset growth and high-margin murabaha and mudarabah financing pipelines.',
    supportingEvidence: [
      '100% Shariah compliant by default. Zero interest purification required.',
      'Return on Equity (ROE) expanded to 18.4% from mudarabah financing books.',
      'Deposit base increased by 22% as ethical banking adopts retail market shares.'
    ],
    risks: [
      'Strict liquidity requirements on non-interest instruments constraints rapid deployment.',
      'High-growth cost centers associated with rural branch expansions.'
    ],
    committeeConfidence: 'High (Agreement: 85%)',
    recoveryConfidence: 'Very High (Zero interest defaults, solid recovery collateral backing)'
  },
  {
    stockId: 'OKOMUOIL',
    opportunityScore: 71,
    opportunityRank: 5,
    opportunitySummary: 'Agriculture estate producing rubber and crude palm oil. Serves as an excellent hard-asset inflation hedge with steady export earnings.',
    supportingEvidence: [
      'Strong global pricing in palm oil and rubber products.',
      'High-margin export sales (USD linked) provides solid organic FX hedge.',
      'Steady history of bumper dividend payouts (average 6.2% yield).'
    ],
    risks: [
      'Vulnerability to localized weather patterns and community labor disputes.',
      'Import cost pressure on foreign fertilizer and specialized farm machinery.'
    ],
    committeeConfidence: 'Medium (Agreement: 60%)',
    recoveryConfidence: 'Medium (Intermittent land concession litigation under corporate dispute resolution)'
  }
];

export const MOCK_DCA_SCHEDULES: DCASchedule[] = [
  {
    frequency: 'Weekly',
    amountPerTranche: 100000,
    numberOfTranches: 12,
    targetTickers: ['DANGCEM', 'JAIZBANK'],
    totalExpectedAllocation: 1200000,
    startDate: '2026-07-10',
    description: '12-Week Accumulation Pipeline. High concentration in infrastructure and banking sectors during short-term market consolidation.',
    projectedIncomeImpact: 84000
  },
  {
    frequency: 'Bi-weekly',
    amountPerTranche: 250000,
    numberOfTranches: 8,
    targetTickers: ['MTNN', 'BUAFOODS'],
    totalExpectedAllocation: 2000000,
    startDate: '2026-07-15',
    description: '4-Month High-Yield defensive strategy. Accumulates telecommunications and staples to hedge against inflation spikes.',
    projectedIncomeImpact: 156000
  },
  {
    frequency: 'Monthly',
    amountPerTranche: 500000,
    numberOfTranches: 6,
    targetTickers: ['DANGCEM', 'BUAFOODS', 'OKOMUOIL'],
    totalExpectedAllocation: 3000000,
    startDate: '2026-08-01',
    description: 'Semi-annual Core Equities Accumulation. Builds broad balanced positions in defensive blue chips for low-beta sovereign wealth preservation.',
    projectedIncomeImpact: 220000
  }
];

export const INITIAL_CAPITAL_ALLOCATION: CapitalAllocationObject = {
  id: 'cap-alloc-001',
  availableCapital: 5000000, // ₦5,000,000 available
  recommendedDeployment: 3500000, // ₦3,500,000 deployment suggested
  recommendedCashReserve: 1500000, // ₦1,500,000 cash reserve suggested
  recommendedPositions: [
    {
      stockId: 'DANGCEM',
      action: 'Initiate Position',
      allocationPercentage: 35,
      amountToDeploy: 1225000,
      priceAtRecommendation: 1010.00,
      targetUnits: 1212,
      reason: 'Investment Committee issue consensus BUY with 90% agreement. Massive structural value, solid Shariah balance sheet with low interest-bearing leverage.'
    },
    {
      stockId: 'MTNN',
      action: 'Increase Position',
      allocationPercentage: 25,
      amountToDeploy: 875000,
      priceAtRecommendation: 800.00,
      targetUnits: 1093,
      reason: 'Attractive pullback entry level. High-speed broadband growth represents structural moat. Rebalanced from cash reserves to capture telecom rebound.'
    },
    {
      stockId: 'BUAFOODS',
      action: 'Increase Position',
      allocationPercentage: 20,
      amountToDeploy: 700000,
      priceAtRecommendation: 910.00,
      targetUnits: 769,
      reason: 'Defensive consumer staple hedge. Low leverage profile matches strict portfolio risk limits during high inflation cycles.'
    },
    {
      stockId: 'JAIZBANK',
      action: 'Initiate Position',
      allocationPercentage: 15,
      amountToDeploy: 525000,
      priceAtRecommendation: 8.90,
      targetUnits: 58988,
      reason: 'Primary non-interest banking exposure. Strong liquidity buffers and excellent asset growth metrics.'
    },
    {
      stockId: 'OKOMUOIL',
      action: 'Maintain Position',
      allocationPercentage: 5,
      amountToDeploy: 175000,
      priceAtRecommendation: 1600.00,
      targetUnits: 109,
      reason: 'Hard-asset inflation hedge and export earner. High dividend yields supporting passive income target.'
    }
  ],
  targetAllocation: {
    'DANGCEM': 35,
    'MTNN': 25,
    'BUAFOODS': 20,
    'JAIZBANK': 15,
    'OKOMUOIL': 5
  },
  opportunityRanking: MOCK_OPPORTUNITIES,
  diversificationImpact: 'Spreads asset concentration across infrastructure, telecom, defensive consumer staples, and ethical finance. Single-asset peak risk decreases by 14%.',
  riskImpact: 'Lowers portfolio Beta to 0.74 while maintaining high dividend coverage. Risk buffer capacity improves as interest debt exposure falls to an aggregate of 11.2%.',
  expectedIncome: 245000, // Expected annual Halal dividend yields
  expectedPortfolioHealth: 94, // Out of 100
  expectedRecoveryExposure: 15, // Percent exposure to legacy assets undergoing structural recovery
  committeeReference: 'COMM-DANGCEM-JULY26',
  explanationReference: 'EXP-DEC-0112',
  knowledgeReference: 'KE-DANGCEM-001',
  confidence: 'High',
  lastUpdated: Date.now()
};
