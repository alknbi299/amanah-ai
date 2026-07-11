/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MOCK_STOCKS } from '../../../constants/mockData';
import { Stock } from '../../../types/stock.types';
import { DecisionObject } from '../types/decision.types';

// Let's retrieve existing stock objects or default to custom-crafted stock objects to prevent breaking.
const findStock = (ticker: string): Stock => {
  const stock = MOCK_STOCKS.find(s => s.ticker === ticker);
  if (stock) return stock;
  // Fallback in case of mismatch
  return {
    ticker,
    name: ticker === 'DANGCEM' ? 'Dangote Cement PLC' : ticker === 'MTNN' ? 'MTN Nigeria Communications PLC' : ticker === 'BUAFOODS' ? 'BUA Foods PLC' : ticker === 'JAIZBANK' ? 'Jaiz Bank PLC' : 'NASCON Allied Industries PLC',
    sector: 'Industrial Goods',
    industry: 'Manufacturing',
    halalStatus: 'Halal' as const,
    halalReason: 'Compliant operations.',
    currentPrice: 1000,
    prevClose: 1000,
    change: 0,
    changePercent: 0,
    currency: 'NGN' as const,
    volume: 100000,
    marketCap: 10000000000,
    dividendYield: 2.5,
    peRatio: 15,
    description: 'Fallback stock',
    recoveryScore: 80,
    confidenceScore: 80,
    catalystScore: 80,
    technicalScore: 80,
    fundamentalScore: 80,
    valuationScore: 80,
    recommendation: 'Buy',
    aiRecommendationReason: 'Fallback reasoning.',
    sentiment: 'Neutral' as const,
    historicalSignals: [],
    shariahComplianceDetails: {
      primaryActivity: 'Compliant operations',
      debtToEquityRatio: 10,
      interestIncomeRatio: 1,
      cashAndInterestReceivablesRatio: 10,
      lastAuditDate: '2026-06-01'
    }
  };
};

export const MOCK_DECISIONS: DecisionObject[] = [
  {
    id: 'dec-dangcem',
    stock: findStock('DANGCEM'),
    recommendation: 'BUY',
    previousRecommendation: 'HOLD',
    confidence: 'Very High',
    confidenceScore: 92,
    priority: 2,
    suggestedAllocation: 15, // 15% of allocation
    suggestedInvestmentAmount: 35000,
    portfolioImpact: {
      concentrationImpact: 'Maintains healthy sector-level equilibrium.',
      diversificationImpact: 'Offsets consumer staples risk exposure.',
      sectorExposureChange: 'Increases Industrial Goods exposure by +1.8%.',
      dividendImpact: 'Boosts overall weighted dividend yield by +0.32%.',
      riskImpact: 'Reduces portfolio standard deviation slightly due to low beta (0.65).'
    },
    summary: 'Dangote Cement remains highly profitable with unbeatable market leadership and stellar Shariah metrics.',
    explanation: 'The Decision Engine recommends BUYing Dangote Cement due to its exceptional operating cash flow, robust domestic pricing power, and ultra-safe leverage posture. Shariah debt compliance metrics are exceptionally clean, with Debt-to-Assets sitting at just 14.2% (well below the 33.0% regulatory ceiling). High export volumes from the Okpella and Ibese hubs act as substantial currency-hedged catalysts.',
    positiveEvidence: [
      'Debt-to-Assets ratio is at 14.2%, well below the 33% AAOIFI threshold.',
      'Industry-leading operating margins exceeding 42%.',
      'Expanding cement export terminals to neighboring West African nations, providing foreign exchange revenue.',
      'Completed share buyback scheme, reducing outstanding share count and supporting price floor.'
    ],
    negativeEvidence: [
      'Rising logistics fuel prices (diesel) squeezing road distribution margins.',
      'Sovereign macroeconomic volatility and NGN currency depreciation affecting import machinery spares.'
    ],
    risks: [
      'Inflationary pressures on raw materials (gypsum, coal).',
      'FX scarcity of Spare parts for plant expansions.',
      'Sub-regional political tensions across West African export corridors.'
    ],
    counterarguments: [
      'Despite premium pricing power, a severe infrastructure budget squeeze by the federal government could reduce bulk sales volume.',
      'If diesel prices spike another 50%, distribution costs will eat significantly into net profit margins.'
    ],
    catalysts: [
      'Commissioning of additional export terminals in the second half of 2026.',
      'Scheduled infrastructure investments under the national capital expenditure budget.'
    ],
    missingInformation: [
      'Detailed breakdown of energy efficiency (gas vs. coal) in the newly commissioned Ibese line.',
      'Pending quarterly regulatory carbon-tax impact audit.'
    ],
    assumptions: [
      'National cement demand will grow by at least 6% YoY.',
      'The Central Bank of Nigeria will stabilize exchange rates within ±10% band.',
      'Sponsor Dangote Group will maintain current equity governance structure.'
    ],
    suggestedReviewDate: 'Next Earnings Release (Q3 2026)',
    lastUpdated: Date.now() - 3600000 * 2, // 2 hours ago
    decisionHistory: [
      { timestamp: Date.now() - 3600000 * 48, recommendation: 'HOLD', reason: 'Temporary consolidation during fuel subsidy policy shift.' },
      { timestamp: Date.now() - 3600000 * 120, recommendation: 'BUY GRADUALLY', reason: 'Initial accumulation on price drop.' }
    ],
    status: 'ACTIVE'
  },
  {
    id: 'dec-mtnn',
    stock: findStock('MTNN'),
    recommendation: 'HOLD',
    previousRecommendation: 'REDUCE',
    confidence: 'Medium',
    confidenceScore: 74,
    priority: 4,
    suggestedAllocation: 10,
    suggestedInvestmentAmount: 15000,
    portfolioImpact: {
      concentrationImpact: 'Reduces short-term telecom vulnerability.',
      diversificationImpact: 'Ensures digital economy and fintech exposure.',
      sectorExposureChange: 'Slightly decreases tech exposure to 14%.',
      dividendImpact: 'Sustains portfolio passive cash yield.',
      riskImpact: 'Moderates volatility with strong customer-utility demand.'
    },
    summary: 'Hold MTN Nigeria to monitor foreign exchange lease exposures while MoMo PSB scaling advances.',
    explanation: 'Lease liabilities denominated in foreign currencies continue to create paper-loss volatility in the net income line. However, voice and data demand remain incredibly resilient, growing at a solid double-digit clip. MoMo Active Wallet user growth accelerates, which serves as a massive fintech recovery catalyst. We recommend a HOLD posture until lease revisions are finalized.',
    positiveEvidence: [
      'Data traffic revenue grew by +24% YoY, matching expectations.',
      'Active MoMo PSB wallets surpassed 8 million users, expanding mobile financial services.',
      'Shariah compliance standards are maintained with debt levels at 28.4%.'
    ],
    negativeEvidence: [
      'Severe unrealized FX losses on foreign-currency denominated tower leases.',
      'Subscriber identification module (SIM) linkage regulations restricting unregistered lines.'
    ],
    risks: [
      'Persistent volatility of the Naira against the US Dollar.',
      'Aggressive regulatory fine or tax audit risk characteristic of the telecom sector.'
    ],
    counterarguments: [
      'If Naira stabilizes, MTNN will immediately print a massive margin recovery, meaning buying now would be superior to holding.',
      'If lease renegotiations drag, paper losses will eventually impair dividend distribution capability.'
    ],
    catalysts: [
      'Finalization of tower lease currency-reindexing contracts.',
      'Possible spin-off or private valuation of the MoMo PSB fintech unit.'
    ],
    missingInformation: [
      'Exact conversion rate used for outstanding dollar lease liabilities in the upcoming semi-annual audit.',
      'Progress update on the regulatory SIM-verification clearance backlog.'
    ],
    assumptions: [
      'Naira volatility will remain within reasonable projections.',
      'Capital expenditure budgets will successfully transition to local currency contracts.'
    ],
    suggestedReviewDate: 'Lease Contract Review Date (August 2026)',
    lastUpdated: Date.now() - 3600000 * 5, // 5 hours ago
    decisionHistory: [
      { timestamp: Date.now() - 3600000 * 72, recommendation: 'REDUCE', reason: 'Intense FX headwind causing debt ceiling warning alerts.' },
      { timestamp: Date.now() - 3600000 * 200, recommendation: 'HOLD', reason: 'Defensive posturing during national subscriber regulatory shifts.' }
    ],
    status: 'ACTIVE'
  },
  {
    id: 'dec-buafoods',
    stock: findStock('BUAFOODS'),
    recommendation: 'BUY GRADUALLY',
    previousRecommendation: 'WAIT',
    confidence: 'High',
    confidenceScore: 82,
    priority: 3,
    suggestedAllocation: 12,
    suggestedInvestmentAmount: 25000,
    portfolioImpact: {
      concentrationImpact: 'Strengthens defensive consumer staples posture.',
      diversificationImpact: 'Balances industrial cyclicality of Dangote Cement.',
      sectorExposureChange: 'Increases consumer foods exposure to 18%.',
      dividendImpact: 'Slightly dilutes total yield but increases capital preservation probability.',
      riskImpact: 'Provides solid downside insulation due to inelastic demand for flour/sugar.'
    },
    summary: 'Accumulate positions as new pasta and sugar production lines come online to substitute imports.',
    explanation: 'BUA Foods enjoys incredibly consistent margins because staple foodstuffs like pasta, sugar, and flour have inelastic demand in Nigeria. The commissioning of the integrated sugar estate at Lafiagi and expansion of Port Harcourt pasta production lines are key growth drivers. Although valuations are somewhat premium, accumulating slowly is advised due to pristine Shariah metrics.',
    positiveEvidence: [
      'Outstandingly clean Shariah leverage profile with debt-to-equity at 8.6%.',
      'Lafiagi sugar refinery project moving into commercial production.',
      'Pricing power enables full pass-through of wheat and raw material inflation.'
    ],
    negativeEvidence: [
      'Premium P/E multiple of 24.6x compared to historical domestic consumer peer average of 14x.',
      'Port congestion and inland freight transport costs delaying raw sugar bulk deliveries.'
    ],
    risks: [
      'Global wheat price spikes due to Black Sea shipping volatility.',
      'Diesel cost increases impacting domestic haulage fleet operations.'
    ],
    counterarguments: [
      'A domestic competitor lowering margins could lead to severe price wars in the refined sugar space.',
      'Valuation multiple is so high that any earnings miss will cause a massive price correction.'
    ],
    catalysts: [
      'Full commercial rollout of Lafiagi sugar phase 2.',
      'Announcement of final year-end dividend payout schedule.'
    ],
    missingInformation: [
      'Exact milling output from the expanded Port Harcourt plant.',
      'Interim capital expenditure outlay for the gas-turbined power plant installation.'
    ],
    assumptions: [
      'Sugar export restrictions from major producers like India will keep refined prices stable.',
      'Domestic consumer spending on basic food staples will not contract.'
    ],
    suggestedReviewDate: 'Lafiagi Sugar Project Commissioning (September 2026)',
    lastUpdated: Date.now() - 3600000 * 12, // 12 hours ago
    decisionHistory: [
      { timestamp: Date.now() - 3600000 * 96, recommendation: 'WAIT', reason: 'High valuation premium and delays in Lafiagi sugar trial runs.' }
    ],
    status: 'ACTIVE'
  },
  {
    id: 'dec-jaizbank',
    stock: findStock('JAIZBANK'),
    recommendation: 'BUY',
    previousRecommendation: 'BUY GRADUALLY',
    confidence: 'Very High',
    confidenceScore: 95,
    priority: 1,
    suggestedAllocation: 20,
    suggestedInvestmentAmount: 30000,
    portfolioImpact: {
      concentrationImpact: 'Creates the core foundation of our financial holdings.',
      diversificationImpact: 'Introduces counter-cyclical growth assets.',
      sectorExposureChange: 'Establishes 20% weight in non-interest finance.',
      dividendImpact: 'Significantly improves capital appreciation potential with stable dividend payouts.',
      riskImpact: 'Absolute zero interest risk since the bank has 0.0% interest-bearing instruments.'
    },
    summary: 'Jaiz Bank is the premier ethical champion with soaring demand, perfect Shariah compliance, and super cheap multiples.',
    explanation: 'As the pioneer of non-interest banking in West Africa, Jaiz Bank is witnessing explosive demand for ethical financing models (Murabaha, Istisna\'a, and Ijara). ROE has surged past 22% due to excellent asset quality and low cost of funding. It represents the perfect Shariah financial instrument with exactly 0.0% interest-bearing debt, interest income, or interest receivables. Trading at a cheap 8.2x PE ratio, it is our highest conviction BUY.',
    positiveEvidence: [
      '100% compliant operations verified by the Shariah Advisory Board with exactly 0% interest ratios.',
      'ROE exceeds 22% while non-performing loans (NPL) are at a sector low of 2.1%.',
      'Rating upgraded to BBB+ with stable outlook due to solid liquidity buffers.'
    ],
    negativeEvidence: [
      'Capital adequacy margins are close to Central Bank requirements, which may prompt a future equity capital raise.'
    ],
    risks: [
      'Regulatory changes in Islamic banking guidelines by the CBN.',
      'Talent flight of certified non-interest banking specialists.'
    ],
    counterarguments: [
      'An impending capital rights issue might temporarily dilute earnings per share in the short run.',
      'Competitive entry from conventional banks launching Islamic windows could erode market share.'
    ],
    catalysts: [
      'Integration of new micro-finance non-interest agency digital endpoints.',
      'Semi-annual financial results publication showing sustained asset-book expansion.'
    ],
    missingInformation: [
      'Specific timeframe and terms for the proposed capital injection or tier-2 capital raise.'
    ],
    assumptions: [
      'Islamic banking sector growth will continue to outpace conventional banking growth by 3x.',
      'The bank will maintain its 100% clean Shariah audit track record.'
    ],
    suggestedReviewDate: 'Next Shariah Advisory Council Audit (September 2026)',
    lastUpdated: Date.now() - 3600000 * 1, // 1 hour ago
    decisionHistory: [
      { timestamp: Date.now() - 3600000 * 24, recommendation: 'BUY GRADUALLY', reason: 'Accumulating before the rating upgrade announcement.' },
      { timestamp: Date.now() - 3600000 * 120, recommendation: 'BUY', reason: 'Clean annual audit release confirming zero non-permissible earnings.' }
    ],
    status: 'ACTIVE'
  },
  {
    id: 'dec-nascon',
    stock: findStock('NASCON'),
    recommendation: 'REDUCE',
    previousRecommendation: 'HOLD',
    confidence: 'High',
    confidenceScore: 80,
    priority: 5,
    suggestedAllocation: 5,
    suggestedInvestmentAmount: 5000,
    portfolioImpact: {
      concentrationImpact: 'Safely trims exposure to high logistics cost segments.',
      diversificationImpact: 'Reallocates capital to higher-conviction financial/industrial nodes.',
      sectorExposureChange: 'Trims Consumer Goods exposure by -1.5%.',
      dividendImpact: 'Protects overall capital value at the cost of short-term dividend income.',
      riskImpact: 'Shields portfolio from local fuel inflation volatility.'
    },
    summary: 'Trim positions as rising logistics and energy overheads temporarily contract seasoning product margins.',
    explanation: 'While NASCON holds an enviable monopoly in culinary salt, its seasoning lines are highly exposed to rising distribution overheads due to high diesel prices. Recent quarterly reports indicate a squeeze on operating margins. We recommend trimming NASCON exposure to 5% and rotating cash into higher-conviction, low-energy cost assets like Jaiz Bank.',
    positiveEvidence: [
      'Clean Shariah financial ratios with debt-to-assets at 11.2%, well below limits.',
      'Robust salt brand equity and consistent retail pricing power.',
      'Excellent historical dividend payout track record (6.49% current yield).'
    ],
    negativeEvidence: [
      'Operating margins contracted by 340 bps due to haulage and logistics diesel inflation.',
      'Delays in the commissioning of the new salt packaging plant in Apapa.'
    ],
    risks: [
      'Persistent high cost of logistics fuel across major distribution routes.',
      'Severe congestion along the port corridor affecting raw salt imports.'
    ],
    counterarguments: [
      'If diesel prices drop suddenly due to local refining capacity, margins will pop instantly, making this reduction premature.',
      'If Dangote Group merges NASCON with another food unit, a premium buyout offer could be triggered.'
    ],
    catalysts: [
      'Successful commissioning of the Apapa automated salt packaging plant.',
      'Announcement of corporate merger plans or joint logistics optimization.'
    ],
    missingInformation: [
      'Breakdown of logistics costs split between third-party contractors and Dangote fleets.',
      'Audited report on raw salt import price protection agreements.'
    ],
    assumptions: [
      'Local diesel prices will remain above ₦1,200/litre for the foreseeable quarter.',
      'Retail salt price increases will only partially cover raw material cost hikes.'
    ],
    suggestedReviewDate: 'Apapa Packaging Plant Operational Release (October 2026)',
    lastUpdated: Date.now() - 3600000 * 24, // 1 day ago
    decisionHistory: [
      { timestamp: Date.now() - 3600000 * 168, recommendation: 'HOLD', reason: 'Waiting for preliminary logistics cost audit reports.' }
    ],
    status: 'ACTIVE'
  }
];
