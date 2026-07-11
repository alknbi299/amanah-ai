/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnalystEvaluation, CommitteeHistoryItem, BehaviouralCoachReport, CommitteeDashboardStats } from '../types/committee.types';

// Let's create mock data for DANGCEM (Primary focus), MTNN (Tech/Telecom), NESTLE (Inflationary Consumer Staples)

export const MOCK_ANALYSTS_DANGCEM: AnalystEvaluation[] = [
  {
    id: 'portfolio-manager',
    name: 'Portfolio Manager',
    responsibility: 'Capital Allocation & Target Exposure Routing',
    description: 'Binds individual recommendations to current portfolio constraint buffers, cash positions, and sector concentration limits.',
    evaluationSummary: 'Dangote Cement represents our core industrial conviction. With cash levels currently at 12%, an increase from 4.0% to 8.0% target allocation is fully compliant with our 10% single-asset cap.',
    recommendation: 'Buy Gradually',
    confidence: 'High',
    confidenceScore: 85,
    supportingEvidence: [
      'Industrial sector is currently underweight relative to target 20% allocation.',
      'Sufficient cash buffer (12% of portfolio) to support gradual accumulation without borrowing.',
      'Asset liquidity allows deployment of N50M tranches with minimal market impact.'
    ],
    counterEvidence: [
      'Concentration would exceed competitor BUA Cement exposure by a 3:1 ratio.',
      'FX exposure on raw gypsum imports continues to compress cash-flow margins.'
    ],
    risks: [
      'Over-concentration in manufacturing sector if BUA Cement also triggers a buy signal.',
      'Temporary cash drag if the stock remains range-bound for more than 90 days.'
    ],
    relatedSignals: ['SIG-001', 'SIG-005'],
    relatedRecovery: ['REC-001'],
    relatedKnowledge: ['KE-001', 'KE-003'],
    lastUpdated: Date.now() - 3600000 * 2 // 2 hours ago
  },
  {
    id: 'fundamental-analyst',
    name: 'Fundamental Analyst',
    responsibility: 'Balance Sheet, Earnings Quality & Cash Flow',
    description: 'Inspects financial statements, operating margins, leverage limits, and organic earnings quality.',
    evaluationSummary: 'Dangote Cement displays exceptional operational efficiency. Q1 gross margin held at 62.4% despite severe inflationary pressures on transport fuel. Debt-to-equity is highly stable.',
    recommendation: 'Buy',
    confidence: 'Very High',
    confidenceScore: 92,
    supportingEvidence: [
      'Year-on-year revenue growth of +24.5% driven by domestic volume expansions.',
      'Net debt to EBITDA ratio decreased to 1.1x, well below the 2.5x regulatory and prudential ceiling.',
      'Return on Equity (ROE) remains outstanding at 28.6%.'
    ],
    counterEvidence: [
      'Rising energy input costs (gas and diesel) increased production costs by +18.2%.',
      'Finance costs grew due to higher local interest rate environment.'
    ],
    risks: [
      'Further devaluation of the Naira raising cost of imported spare parts.',
      'Slower domestic infrastructure spending cutting public cement demand.'
    ],
    relatedSignals: ['SIG-001'],
    relatedRecovery: ['REC-001', 'REC-002'],
    relatedKnowledge: ['KE-001', 'KE-005'],
    lastUpdated: Date.now() - 3600000 * 4
  },
  {
    id: 'technical-analyst',
    name: 'Technical Analyst',
    responsibility: 'Price Action, Momentum, Volume & Trends',
    description: 'Decodes market sentiment, structural breakouts, moving average support, and trend velocity indicators.',
    evaluationSummary: 'DANGCEM has formed a strong double-bottom support base at N650. Trading volume is expanding on up-days, signaling institutional accumulation. The 50-day EMA has crossed above the 200-day EMA.',
    recommendation: 'Strong Buy',
    confidence: 'High',
    confidenceScore: 80,
    supportingEvidence: [
      'Golden Cross confirmation on the daily chart (50-day EMA crossing 200-day EMA).',
      'RSI is consolidating at 62, indicating strong bullish momentum with room to run before overbought.',
      'Accumulation/Distribution index reached a 12-month high.'
    ],
    counterEvidence: [
      'Immediate resistance at N720 has capped gains twice in the last quarter.',
      'Daily average volume remains slightly below the 5-year cyclical peak.'
    ],
    risks: [
      'False breakout if overall NGX market index undergoes a technical correction.',
      'Short-term profit-taking at the N720 resistance boundary.'
    ],
    relatedSignals: ['SIG-001', 'SIG-003'],
    relatedRecovery: [],
    relatedKnowledge: ['KE-003'],
    lastUpdated: Date.now() - 3600000 * 1
  },
  {
    id: 'valuation-analyst',
    name: 'Valuation Analyst',
    responsibility: 'Intrinsic Worth, PE, PB & DCF Models',
    description: 'Runs Discounted Cash Flow (DCF), Dividend Discount Models (DDM), and comparative historical multiples to isolate mispricing.',
    evaluationSummary: 'DANGCEM is trading at a P/E multiple of 13.8x, which is a 15% discount to its 5-year median of 16.2x. Our conservative 3-stage DCF model suggests an intrinsic fair value of N840.',
    recommendation: 'Buy',
    confidence: 'High',
    confidenceScore: 78,
    supportingEvidence: [
      'Trading at 15% discount to historical average P/E multiples.',
      'DCF base case points to a N840 valuation, offering a 24% margin of safety.',
      'Dividend yield of 4.8% provides a reliable, secure yield floor.'
    ],
    counterEvidence: [
      'Industry-wide peer valuation multiples have compressed globally.',
      'Required rate of return (WACC) increased to 16.5% due to rising sovereign risk free rate.'
    ],
    risks: [
      'Value trap risk if local market multiples continue to compress due to foreign capital exits.',
      'Slower long-term growth assumptions if fuel distribution costs stay elevated.'
    ],
    relatedSignals: [],
    relatedRecovery: ['REC-001'],
    relatedKnowledge: ['KE-001'],
    lastUpdated: Date.now() - 3600000 * 6
  },
  {
    id: 'recovery-analyst',
    name: 'Recovery Analyst',
    responsibility: 'Friction Resolution & Balance-Sheet Restructuring',
    description: 'Audits physical debt paydowns, balance sheet restructuring, and operational re-balancings under the Recovery Intelligence framework.',
    evaluationSummary: 'DANGCEM completed the validation of its N42B non-interest debt write-down. This structural balance-sheet release reduces total leverage and enhances free cash flow buffers by N3.4B annually.',
    recommendation: 'Strong Buy',
    confidence: 'Very High',
    confidenceScore: 95,
    supportingEvidence: [
      'Successful completion of N42B debt write-down validation lowers total liabilities.',
      'Recovery Score upgraded to 82/100, indicating high resolution probability of legacy debt overhangs.',
      'Interest cover ratio improved from 4.2x to 5.8x following the deleveraging action.'
    ],
    counterEvidence: [
      'Regulatory compliance checks delayed the final certification by 3 weeks.',
      'Some minor auxiliary disputes on tax treatment of the write-down remain active.'
    ],
    risks: [
      'Reversal of tax write-offs if state-level revenue authorities challenge the federal audit rulings.',
      'Operational cash flow lags behind the paper-deleveraging metrics.'
    ],
    relatedSignals: ['SIG-005'],
    relatedRecovery: ['REC-001', 'REC-002'],
    relatedKnowledge: ['KE-001', 'KE-002'],
    lastUpdated: Date.now() - 3600000 * 3
  },
  {
    id: 'risk-analyst',
    name: 'Risk Analyst',
    responsibility: 'Sovereign, Sectoral & Systemic Drawdown Buffers',
    description: 'Models maximum drawdown scenarios, sector correlation spikes, and tail-risk volatility parameters.',
    evaluationSummary: 'DANGCEM remains the lowest-beta asset in our industrial basket (Beta: 0.68). However, portfolio correlation metrics are elevated, and high regional sovereign inflation poses a systemic risk.',
    recommendation: 'Hold',
    confidence: 'Medium',
    confidenceScore: 65,
    supportingEvidence: [
      'Excellent historical defensive profile (maximum historical drawdown is 14% below market average).',
      'Strong local currency liquidity protects against immediate liquidity squeezes.'
    ],
    counterEvidence: [
      'Correlation with the overall NGX Index spiked to 0.82 during the last market-wide sell-off.',
      'Systemic currency depreciation reduces the real dollar-denominated return metrics.'
    ],
    risks: [
      'Sovereign rating downgrade leading to broader equity market liquidations.',
      'Unscheduled maintenance at the Obajana manufacturing kiln causing volume shortfalls.'
    ],
    relatedSignals: ['SIG-002'],
    relatedRecovery: [],
    relatedKnowledge: ['KE-005'],
    lastUpdated: Date.now() - 3600000 * 5
  },
  {
    id: 'news-analyst',
    name: 'News Analyst',
    responsibility: 'Regulatory Posture & Sentiment Extraction',
    description: 'Tracks news volume, public sentiment metrics, board room filings, and regulatory announcements.',
    evaluationSummary: 'Sentiment is overwhelmingly positive. Media coverage focusing on Dangote Cement’s expansion into eco-friendly biofuel has driven news sentiment scores to +0.72.',
    recommendation: 'Buy',
    confidence: 'Medium',
    confidenceScore: 70,
    supportingEvidence: [
      'High news volume (+45% above 30-day average) with highly constructive framing.',
      'Public praise of the company’s corporate social responsibility program in local regions.'
    ],
    counterEvidence: [
      'Sporadic critical reports on carbon emissions in adjacent community zones.',
      'A minor fine from the environmental agency for transport fleet compliance issues.'
    ],
    risks: [
      'Sudden shift in political posture towards key industrial conglomerates.',
      'Negative publicity if biofuel raw material sourcing faces logistics delays.'
    ],
    relatedSignals: ['SIG-004'],
    relatedRecovery: [],
    relatedKnowledge: ['KE-004'],
    lastUpdated: Date.now() - 3600000 * 8
  },
  {
    id: 'shariah-analyst',
    name: 'Shariah Analyst',
    responsibility: 'Ethical and Shariah-Compliance Auditing',
    description: 'Strictly audits interest-bearing debt limits, non-permissible income, and core commercial ethics compliance.',
    evaluationSummary: 'DANGCEM is fully Shariah-compliant. Following the N42B debt write-down, total interest-bearing debt to market capitalization stands at 14.8%, far below the 33% maximum ceiling.',
    recommendation: 'Strong Buy',
    confidence: 'Very High',
    confidenceScore: 98,
    supportingEvidence: [
      'Interest-bearing debt to market cap is 14.8%, safely below the Shariah 33% ceiling.',
      'Non-permissible interest income is less than 0.8% of total revenue, well within the 5% purification limit.',
      'Business model is highly ethical, focusing on physical infrastructure and domestic housing materials.'
    ],
    counterEvidence: [
      'Use of minor conventional financing facilities for import letters of credit (currently under active purification).',
      'Interest-bearing cash receivables ratio is close to 22% (ceiling is 33%).'
    ],
    risks: [
      'Fluctuations in market capitalization that could artificially elevate the debt ratio toward the ceiling.',
      'Unintended accumulation of interest-bearing deposits in foreign trade accounts.'
    ],
    relatedSignals: [],
    relatedRecovery: ['REC-001'],
    relatedKnowledge: ['KE-002'],
    lastUpdated: Date.now() - 3600000 * 12
  },
  {
    id: 'macro-economist',
    name: 'Macro Economist',
    responsibility: 'Inflation, Commodity Sourcing & Sovereign Shifts',
    description: 'Analyzes GDP growth trends, interest rate policies, local inflation, and fuel/energy commodity price curves.',
    evaluationSummary: 'The macroeconomic backdrop in Nigeria remains challenging with inflation at 28%. However, DANGCEM has high pricing power, passing cost increases to consumers without demand destruction.',
    recommendation: 'Buy Gradually',
    confidence: 'Medium',
    confidenceScore: 60,
    supportingEvidence: [
      'High pricing power allows margin protection (obvious from continuous stable operating margins).',
      'Biofuel initiative protects against volatility in conventional diesel pricing.'
    ],
    counterEvidence: [
      'High sovereign inflation continues to depress real disposable income across the retail segment.',
      'The central bank’s tight monetary stance keeps interest rates elevated, raising cost of capital.'
    ],
    risks: [
      'Unexpected hikes in fuel tariffs or gas transport costs.',
      'Broader slowdown in GDP hindering major private housing starts.'
    ],
    relatedSignals: ['SIG-003'],
    relatedRecovery: [],
    relatedKnowledge: ['KE-004'],
    lastUpdated: Date.now() - 3600000 * 10
  },
  {
    id: 'behavioural-coach',
    name: 'Behavioural Coach',
    responsibility: 'Trading Psychology & Fiduciary Discipline',
    description: 'Mitigates common psychological cognitive errors such as over-concentration, loss aversion, FOMO, and trend-chasing.',
    evaluationSummary: 'The investment team shows a tendency to over-concentrate in industrial leaders. Accumulating DANGCEM slowly using structured Dollar Cost Averaging protects our capital against entry-timing errors.',
    recommendation: 'Buy Gradually',
    confidence: 'High',
    confidenceScore: 82,
    supportingEvidence: [
      'Using a gradual purchase plan reduces the psychological stress of entry-timing on volatile weeks.',
      'Promotes patience: waiting for clear price triggers rather than chasing momentum on green spikes.'
    ],
    counterEvidence: [
      'Could cause the team to miss the absolute bottom of the cycle if momentum shifts upward rapidly.',
      'Slightly higher transaction overhead due to multiple smaller trade executions.'
    ],
    risks: [
      'Timing-inertia: missing the strategic accumulation window if buy limits are set too low.',
      'FOMO buying if the stock breaks past the N720 level before the target size is reached.'
    ],
    relatedSignals: ['SIG-001'],
    relatedRecovery: [],
    relatedKnowledge: [],
    lastUpdated: Date.now() - 3600000 * 24
  }
];

export const MOCK_ANALYSTS_MTNN: AnalystEvaluation[] = [
  {
    id: 'portfolio-manager',
    name: 'Portfolio Manager',
    responsibility: 'Capital Allocation & Target Exposure Routing',
    description: 'Binds individual recommendations to current portfolio constraint buffers.',
    evaluationSummary: 'MTNN is our largest telecom anchor. Current exposure is 6.5%. We recommend holding to see how FX costs settle in the upcoming earnings statement.',
    recommendation: 'Hold',
    confidence: 'High',
    confidenceScore: 80,
    supportingEvidence: [
      'Maintains stable portfolio yield through recurring interim payouts.',
      'Provides useful defensive characteristics during industrial downturns.'
    ],
    counterEvidence: [
      'Elevated tech-sector weight limits further aggressive purchases.',
      'High cash flow volatility due to international equipment leasing obligations.'
    ],
    risks: [
      'Sector over-exposure if competitive telecom assets also undergo accumulation.'
    ],
    relatedSignals: ['SIG-002'],
    relatedRecovery: [],
    relatedKnowledge: ['KE-005'],
    lastUpdated: Date.now() - 3600000 * 12
  },
  {
    id: 'fundamental-analyst',
    name: 'Fundamental Analyst',
    responsibility: 'Balance Sheet, Earnings Quality & Cash Flow',
    description: 'Inspects financial statements and cash generation cycles.',
    evaluationSummary: 'MTN Nigeria shows excellent revenue growth in data (+34%) and fintech, but net profit margins are under pressure from foreign-exchange debt revaluations.',
    recommendation: 'Hold',
    confidence: 'High',
    confidenceScore: 75,
    supportingEvidence: [
      'Excellent subscriber growth and massive expansion in MoMo fintech wallets.',
      'Stable EBITDA margin at 49.5%, displaying excellent underlying operational cash flow.'
    ],
    counterEvidence: [
      'Severe net loss impact on paper due to dollar-denominated tower lease agreements.',
      'Negative retained earnings buffer limits immediately massive final dividends.'
    ],
    risks: [
      'Further devaluation of local currency worsening lease translation costs.',
      'Increased taxation and regulatory levies on telecommunication networks.'
    ],
    relatedSignals: ['SIG-002'],
    relatedRecovery: [],
    relatedKnowledge: ['KE-005'],
    lastUpdated: Date.now() - 3600000 * 14
  },
  {
    id: 'shariah-analyst',
    name: 'Shariah Analyst',
    responsibility: 'Ethical and Shariah-Compliance Auditing',
    description: 'Strictly audits interest-bearing debt limits and core ethics compliance.',
    evaluationSummary: 'MTNN is currently on the compliance borderline. Debt-to-market capitalization stands at 31.4%, which is close to the 33% maximum ceiling. Continuous monitoring is required.',
    recommendation: 'Wait',
    confidence: 'Very High',
    confidenceScore: 95,
    supportingEvidence: [
      'Fintech operations (MoMo) are structured around non-interest payment models.',
      'Debt-to-market cap (31.4%) is currently compliant, but has elevated risk of breaching the limit if the price drops.'
    ],
    counterEvidence: [
      'Conventional commercial financing represents a massive part of their infrastructure lease structure.',
      'Non-permissible income from gaming or short-code auxiliary services represents 2.8% (purification required).'
    ],
    risks: [
      'A decline in share price would push the debt-to-market cap ratio past the 33% non-compliant threshold.',
      'Introduction of interest-bearing peer-to-peer credit inside fintech apps.'
    ],
    relatedSignals: [],
    relatedRecovery: [],
    relatedKnowledge: [],
    lastUpdated: Date.now() - 3600000 * 18
  },
  // We can fill out MTNN with simpler items or let the service expand them dynamically.
];

export const MOCK_ANALYSTS_NESTLE: AnalystEvaluation[] = [
  {
    id: 'portfolio-manager',
    name: 'Portfolio Manager',
    responsibility: 'Capital Allocation & Target Exposure Routing',
    description: 'Binds individual recommendations to current portfolio constraint buffers.',
    evaluationSummary: 'NESTLE exposure has been trimmed to 2.0% due to margin deterioration. We should remain on the sidelines for now.',
    recommendation: 'Wait',
    confidence: 'High',
    confidenceScore: 85,
    supportingEvidence: [
      'Successfully reduced exposure prior to the recent dividend suspension.',
      'Underweight stance protects total portfolio asset value.'
    ],
    counterEvidence: [
      'Could miss out on rapid technical recovery from oversold territories.',
      'Valuable brand equity might trigger sudden institutional buyout.'
    ],
    risks: [
      'Opportunity cost of holding idle cash instead of high-yield defensive sectors.'
    ],
    relatedSignals: [],
    relatedRecovery: [],
    relatedKnowledge: [],
    lastUpdated: Date.now() - 3600000 * 10
  },
  {
    id: 'fundamental-analyst',
    name: 'Fundamental Analyst',
    responsibility: 'Balance Sheet, Earnings Quality & Cash Flow',
    description: 'Inspects financial statements and earnings quality.',
    evaluationSummary: 'NESTLE is suffering from severe margin compression. Raw ingredient input costs for cocoa and sugar rose by +42%, while consumer wallets cannot bear further price hikes.',
    recommendation: 'Reduce',
    confidence: 'Very High',
    confidenceScore: 90,
    supportingEvidence: [
      'Operating profit margin compressed from 21% to 11% in 12 months.',
      'Suspension of interim dividends signals intense balance sheet cash crunch.'
    ],
    counterEvidence: [
      'Revenue growth in local currency remains positive at +8%.',
      'Strong institutional support from the parent group Nestlé S.A.'
    ],
    risks: [
      'Prolonged cocoa supply shortages due to West African weather patterns.',
      'Complete depletion of equity reserves requiring dilutive equity raises.'
    ],
    relatedSignals: [],
    relatedRecovery: [],
    relatedKnowledge: [],
    lastUpdated: Date.now() - 3600000 * 12
  },
  {
    id: 'shariah-analyst',
    name: 'Shariah Analyst',
    responsibility: 'Ethical and Shariah-Compliance Auditing',
    description: 'Strictly audits interest-bearing debt limits and core ethics compliance.',
    evaluationSummary: 'NESTLE is Shariah-compliant (debt-to-market cap is 24.5%), but high financial stress increases risk of unconventional conventional lending structures.',
    recommendation: 'Hold',
    confidence: 'High',
    confidenceScore: 88,
    supportingEvidence: [
      'Debt ratio (24.5%) complies with standard Shariah thresholds.',
      'Core business of child nutrition and family dairy is ethically outstanding.'
    ],
    counterEvidence: [
      'High conventional short-term debt is used to purchase local raw materials.'
    ],
    risks: [
      'Use of non-Islamic interest-bearing emergency lines to cover raw material deficits.'
    ],
    relatedSignals: [],
    relatedRecovery: [],
    relatedKnowledge: [],
    lastUpdated: Date.now() - 3600000 * 16
  }
];

// Reconstruct 10 analyst templates that we can use to pad/build full 10-analyst panels for any stock
export const DEFAULT_ANALYST_TEMPLATES = [
  { id: 'portfolio-manager', name: 'Portfolio Manager' },
  { id: 'fundamental-analyst', name: 'Fundamental Analyst' },
  { id: 'technical-analyst', name: 'Technical Analyst' },
  { id: 'valuation-analyst', name: 'Valuation Analyst' },
  { id: 'recovery-analyst', name: 'Recovery Analyst' },
  { id: 'risk-analyst', name: 'Risk Analyst' },
  { id: 'news-analyst', name: 'News Analyst' },
  { id: 'shariah-analyst', name: 'Shariah Analyst' },
  { id: 'macro-economist', name: 'Macro Economist' },
  { id: 'behavioural-coach', name: 'Behavioural Coach' }
];

export const MOCK_BEHAVIOURAL_COACH: BehaviouralCoachReport = {
  overallAssessment: 'The investment team displays excellent compliance discipline, but occasionally falls victim to early-entry anxiety (FOMO) and defensive over-diversification. Active implementation of structured buy brackets has successfully mitigated these timing errors.',
  dominantBiases: [
    'Conglomerate Bias: A tendency to over-allocate to multi-sector industrial leaders while overlooking nimble single-sector innovators.',
    'Status Quo Bias: Retaining historical anchors in telecommunication giants despite visible balance sheet leverage stress.'
  ],
  strengths: [
    'Excellent adherence to Shariah debt limits, proactively auditing receivables before major capital campaigns.',
    'Disciplined risk pruning of assets that violate strict operating margin boundaries (e.g. recent NESTLE exit).'
  ],
  avoidanceRecommendations: [
    'Avoid adding capital to any asset where the debt-to-market cap ratio sits within 3% of the 33% Shariah compliance limit.',
    'Do not double-dip into cyclical sectors during high interest rate tightening campaigns unless operating margins are fully contract-protected.'
  ],
  insights: [
    {
      id: 'insight-1',
      title: 'Tends to over-concentrate',
      description: 'The portfolio occasionally clusters more than 30% of total capital in three industrial conglomerates. While these are high quality, it exposes the fund to systemic sector shocks.',
      category: 'weakness',
      impactLevel: 'Medium',
      remedyAction: 'Implement a strict single-sector portfolio limit of 25% with automated alerts.'
    },
    {
      id: 'insight-2',
      title: 'Buys too early',
      description: 'Our fundamental analysts identify value and initiate positions before technical trends bottom out, resulting in temporary paper drawdowns.',
      category: 'weakness',
      impactLevel: 'Low',
      remedyAction: 'Require technical breakout validation (e.g. 20-day EMA crossing) before executing the first 25% allocation tranche.'
    },
    {
      id: 'insight-3',
      title: 'Improves after earnings',
      description: 'The team shows high discipline in re-evaluating core thesis items immediately following quarterly filings, preventing stale assumptions.',
      category: 'strength',
      impactLevel: 'High',
      remedyAction: 'Continue scheduling mandatory committee review boards within 72 hours of regulatory filings.'
    },
    {
      id: 'insight-4',
      title: 'Holds quality companies',
      description: 'Our average holding period is 18 months, indicating excellent patience and resistance to short-term retail market noise.',
      category: 'strength',
      impactLevel: 'High',
      remedyAction: 'Incentivize long-term performance metrics over monthly speculative gains.'
    }
  ]
};

export const MOCK_COMMITTEE_HISTORY: CommitteeHistoryItem[] = [
  {
    id: 'CH-DANGCEM-01',
    stockId: 'DANGCEM',
    timestamp: Date.now() - 3600000 * 24 * 11, // 11 days ago
    previousRecommendation: 'Hold',
    currentRecommendation: 'Buy Gradually',
    whatChanged: 'Upgrade of Shariah and Recovery Scores following successful debt verification.',
    whyItChanged: 'Dangote Cement completed the auditing of its N42B conventional debt paydown. Shariah Analyst upgraded the compliance margin, and the Recovery Analyst validated the interest cover expansion, shifting the overall score to Buy Gradually.',
    confidenceTrend: 'improving',
    consensusScore: 68
  },
  {
    id: 'CH-NESTLE-01',
    stockId: 'NESTLE',
    timestamp: Date.now() - 3600000 * 24 * 17, // 17 days ago
    previousRecommendation: 'Hold',
    currentRecommendation: 'Wait',
    whatChanged: 'Suspension of interim dividends and cocoa price spikes.',
    whyItChanged: 'Fundamental Analyst downgraded earnings quality following Q1 operating margin collapse. Valuation Analyst raised cost of capital expectations. Committee agreed to suspend buying and wait on the sidelines.',
    confidenceTrend: 'declining',
    consensusScore: 32
  },
  {
    id: 'CH-MTNN-01',
    stockId: 'MTNN',
    timestamp: Date.now() - 3600000 * 24 * 30, // 30 days ago
    previousRecommendation: 'Buy',
    currentRecommendation: 'Hold',
    whatChanged: 'Spike in FX tower lease liabilities.',
    whyItChanged: 'Macro Economist highlighted severe Naira volatility. Risk analyst raised drawdown flags due to MTN’s dollar-indexed lease structure. Recommendation shifted to Hold pending regulatory tariff modifications.',
    confidenceTrend: 'stable',
    consensusScore: 52
  }
];

export const MOCK_COMMITTEE_DASHBOARD: CommitteeDashboardStats = {
  highestConvictionIdeas: [
    { stockId: 'DANGCEM', score: 82, recommendation: 'Buy Gradually' },
    { stockId: 'GTCO', score: 79, recommendation: 'Buy' },
    { stockId: 'PRESCO', score: 74, recommendation: 'Buy' }
  ],
  largestDisagreements: [
    { stockId: 'MTNN', agreement: 60, spread: 'Hold vs Wait' },
    { stockId: 'NESTLE', agreement: 65, spread: 'Reduce vs Wait' },
    { stockId: 'FMN', agreement: 50, spread: 'Buy vs Research More' }
  ],
  strongestBuyConsensus: [
    { stockId: 'DANGCEM', agreement: 90 },
    { stockId: 'GTCO', agreement: 85 }
  ],
  highestRiskHoldings: [
    { stockId: 'NESTLE', riskScore: 84, mainRisk: 'Severe margin squeeze & cocoa cost inflation' },
    { stockId: 'MTNN', riskScore: 72, mainRisk: 'FX tower lease translation losses' }
  ],
  reviewQueue: [
    { stockId: 'MTNN', reason: 'Awaiting Q2 earnings and revised FX impact assessment', priority: 'High' },
    { stockId: 'NESTLE', reason: 'Reviewing raw material commodity hedging contracts', priority: 'Medium' },
    { stockId: 'DANGCEM', reason: 'Obajana cement plant operational audit update', priority: 'Low' }
  ],
  upcomingReviews: [
    { stockId: 'MTNN', date: 'July 12, 2026', type: 'Special Review' },
    { stockId: 'DANGCEM', date: 'July 18, 2026', type: 'Annual Board Audit' },
    { stockId: 'NESTLE', date: 'July 25, 2026', type: 'Quarterly Re-rating' }
  ]
};
