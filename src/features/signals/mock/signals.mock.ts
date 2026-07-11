/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject } from '../types/signals.types';

export const MOCK_SIGNALS: SignalObject[] = [
  // Dangote Cement (DANGCEM)
  {
    id: 'sig-dangcem-001',
    stockId: 'DANGCEM',
    signalName: 'Deleveraging & Debt Reduction',
    signalCategory: 'Fundamental',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Very Strong',
    weight: 0.85,
    confidence: 'Very High',
    summary: 'Core interest-bearing debt ratio dropped from 17.5% to 14.2% over consecutive quarters.',
    description: 'A comprehensive audit of Dangote Cement\'s balance sheet reveals that the firm has aggressively retired high-interest short-term commercial papers. This significantly increases Shariah compliance margin and increases capital buffers against local currency fluctuations.',
    positiveImpact: 'Reduces interest expense burden, elevates Shariah cushion, and unlocks capital for regional expansion.',
    negativeImpact: 'Short-term cash drain from debt settlement reduces immediate liquidity buffers.',
    evidence: [
      'NGX Q2 Filing Note 14 (Interest-bearing liabilities)',
      'Islamic compliance certificate of audit dated June 1, 2026',
      'Debt-to-assets ratio at 14.2% vs 33% maximum regulatory limit'
    ],
    source: 'Q2 2026 Financial Reports & Audit',
    sourceType: 'Quarterly Report',
    timestamp: Date.now() - 3600 * 1000 * 24 * 5, // 5 days ago
    expiryDate: Date.now() + 3600 * 1000 * 24 * 90, // 90 days expiry
    importance: 'Critical',
    trend: 'Improving',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 90, status: 'Neutral', strength: 'Moderate', value: '17.5%', reason: 'Debt consolidation in progress.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 60, status: 'Positive', strength: 'Strong', value: '15.8%', reason: 'First tranche retired.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 30, status: 'Positive', strength: 'Very Strong', value: '14.2%', reason: 'Full Q2 verification complete.' }
    ],
    tags: ['Deleveraging', 'Shariah-Audit', 'Balance-Sheet'],
    isActive: true,
    futureReasoningFields: {
      recoveryLikelihood: 0.95,
      recoveryTargetPrice: 1250,
      aiConfidenceDetails: 'Deterministic mathematical ratios verified without neural bias.'
    },
    lastUpdated: Date.now() - 3600 * 1000 * 3, // 3 hours ago
    relationships: [
      {
        targetSignalId: 'sig-dangcem-003',
        relationType: 'supports',
        description: 'Lower debt ratios directly support valuation improvement by lowering enterprise risk.'
      }
    ]
  },
  {
    id: 'sig-dangcem-002',
    stockId: 'DANGCEM',
    signalName: 'RSI Rebounds from Oversold Zone',
    signalCategory: 'Technical',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Strong',
    weight: 0.65,
    confidence: 'High',
    summary: 'RSI indicator recovered from 28.5 oversold territory to 54.1 on solid accumulation volume.',
    description: 'Technical momentum tracking signals a complete exhaustion of local selling pressure around the 1,000 NGN support band. Volume-weighted MACD has triggered a golden-cross overlay on the 4-hour chart, signaling high accumulation by institutional portfolios.',
    positiveImpact: 'Indicates strong price floor and impending short-term upward trajectory.',
    negativeImpact: 'Short-term volatility can still trigger false momentum signals.',
    evidence: [
      '14-period Daily RSI chart indicators on NGN board',
      'Average daily accumulation volume increase of 45% compared to 20-day MA',
      'MACD line crossed signal line upward at 1,020 NGN'
    ],
    source: 'Technical Price Action Aggregator',
    sourceType: 'Price Action',
    timestamp: Date.now() - 3600 * 1000 * 12, // 12 hours ago
    expiryDate: Date.now() + 3600 * 1000 * 24 * 10, // 10 days expiry
    importance: 'High',
    trend: 'Improving',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 48, status: 'Negative', strength: 'Strong', value: '28.5', reason: 'Oversold price exhaustion.' },
      { timestamp: Date.now() - 3600 * 1000 * 24, status: 'Emerging', strength: 'Moderate', value: '41.2', reason: 'Initial support test.' },
      { timestamp: Date.now() - 3600 * 1000 * 12, status: 'Positive', strength: 'Strong', value: '54.1', reason: 'Momentum confirmation.' }
    ],
    tags: ['Technical-Analysis', 'Momentum', 'RSI-Cross'],
    isActive: true,
    futureReasoningFields: {
      momentumTarget: 1180.00,
      technicalSupportLevel: 1010.00
    },
    lastUpdated: Date.now() - 3600 * 1000 * 1, // 1 hour ago
    relationships: []
  },
  {
    id: 'sig-dangcem-003',
    stockId: 'DANGCEM',
    signalName: 'Undervalued Relative to SSA Peers',
    signalCategory: 'Valuation',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Moderate',
    weight: 0.70,
    confidence: 'High',
    summary: 'P/E ratio of 18.4x trades at a 15% discount to regional sub-Saharan cement operators.',
    description: 'When compared to regional cement heavyweights across South Africa and Kenya, Dangote Cement offers an attractive entry multiple of 18.4x earnings while boasting an EBITDA margin profile that is 8% superior (at 42%). This valuation discount presents a durable margin of safety.',
    positiveImpact: 'Defensive pricing support during broader market liquidations and multiple expansion potential.',
    negativeImpact: 'Country risk discount may limit immediate multiple convergence.',
    evidence: [
      'Bloomberg Africa Cement Intelligence Matrix Q1 2026',
      'Dangote Cement EBITDA margin comparison table',
      'Sub-Saharan Africa Peer P/E multiple average: 21.6x'
    ],
    source: 'Valuation and Peer Model Engine',
    sourceType: 'Corporate Filing',
    timestamp: Date.now() - 3600 * 1000 * 24 * 15, // 15 days ago
    expiryDate: Date.now() + 3600 * 1000 * 24 * 180, // 180 days expiry
    importance: 'Medium',
    trend: 'Stable',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 30, status: 'Positive', strength: 'Moderate', value: '18.1x', reason: 'Undervaluation established.' }
    ],
    tags: ['Valuation', 'Peer-Multiple', 'Margin-of-Safety'],
    isActive: true,
    futureReasoningFields: {
      fairValueEstimate: 1300.00,
      multipleGap: '3.2x'
    },
    lastUpdated: Date.now() - 3600 * 1000 * 24 * 15,
    relationships: []
  },

  // MTN Nigeria (MTNN)
  {
    id: 'sig-mtnn-001',
    stockId: 'MTNN',
    signalName: 'Severe FX Lease Valuation Shock',
    signalCategory: 'Risk',
    signalType: 'Negative',
    status: 'Negative',
    strength: 'Very Strong',
    weight: 0.90,
    confidence: 'Very High',
    summary: 'Foreign exchange fluctuations led to massive non-cash revaluation losses on tower leases.',
    description: 'MTN Nigeria\'s dollar-linked tower leasing agreements with telecom infrastructure providers have triggered substantial unrealized exchange rate losses, dragging down accounting profits despite healthy operational revenues. This poses high balance sheet friction.',
    positiveImpact: 'Tax shield generation from accounting losses protects subsequent cash flows.',
    negativeImpact: 'Suppresses net profit margins, suspends immediate interim dividends, and causes earnings distress.',
    evidence: [
      'MTN Nigeria Q1 Financial Highlights',
      'Tower lease contract exposure assessment (dollar-indexed contracts)',
      'Unrealized FX loss of 320 Billion NGN'
    ],
    source: 'NGX Regulatory Earnings Disclosure',
    sourceType: 'NGX Announcement',
    timestamp: Date.now() - 3600 * 1000 * 24 * 10, // 10 days ago
    expiryDate: Date.now() + 3600 * 1000 * 24 * 60,
    importance: 'Critical',
    trend: 'Declining',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 60, status: 'Neutral', strength: 'Weak', value: 'Moderate FX exposure', reason: 'Initial FX adjustments.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 30, status: 'Negative', strength: 'Strong', value: 'High FX Loss', reason: 'Accelerated local currency volatility.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 10, status: 'Negative', strength: 'Very Strong', value: '320B NGN Loss', reason: 'Full financial impact audited.' }
    ],
    tags: ['FX-Risk', 'Earnings-Shock', 'Tower-Lease'],
    isActive: true,
    futureReasoningFields: {
      renegotiationDeadline: 'December 2026',
      restructuringLikelihood: 0.72
    },
    lastUpdated: Date.now() - 3600 * 1000 * 4,
    relationships: [
      {
        targetSignalId: 'sig-mtnn-002',
        relationType: 'opposes',
        description: 'The massive lease loss severely counterbalances fintech growth gains in the near-term.'
      }
    ]
  },
  {
    id: 'sig-mtnn-002',
    stockId: 'MTNN',
    signalName: 'Active MoMo Wallets Grow 24% YoY',
    signalCategory: 'Growth',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Strong',
    weight: 0.75,
    confidence: 'High',
    summary: 'Fintech transaction volumes rise as active Mobile Money users expand to 4.8 million.',
    description: 'MTN\'s financial services arm MoMo PSB continues its high growth, securing its position as a major non-bank transaction rail in Nigeria. Mobile banking commission revenues grew 31% YoY, proving digital infrastructure diversification is highly active.',
    positiveImpact: 'High-margin transaction-fee revenue that is completely unlinked from traditional voice rate pressures.',
    negativeImpact: 'Regulatory cash reserve requirements on payment service banks limit investment flexibility.',
    evidence: [
      'MoMo PSB Q2 Operating Statistics',
      'Central Bank of Nigeria quarterly financial integration report',
      'Digital revenue share of MTNN expanded from 7.2% to 9.8%'
    ],
    source: 'Quarterly Operating Update',
    sourceType: 'Company Announcement',
    timestamp: Date.now() - 3600 * 1000 * 24 * 8, // 8 days ago
    expiryDate: Date.now() + 3600 * 1000 * 24 * 90,
    importance: 'High',
    trend: 'Improving',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 90, status: 'Positive', strength: 'Moderate', value: '4.1M', reason: 'Expanding merchant network.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 45, status: 'Positive', strength: 'Strong', value: '4.5M', reason: 'Enhanced agency banking rollout.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 8, status: 'Positive', strength: 'Strong', value: '4.8M', reason: 'Q2 milestones met.' }
    ],
    tags: ['Fintech', 'MoMo-PSB', 'Digital-Growth'],
    isActive: true,
    futureReasoningFields: {
      projectedYearEndWallets: '5.5 Million'
    },
    lastUpdated: Date.now() - 3600 * 1000 * 5,
    relationships: []
  },

  // BUA Foods (BUAFOODS)
  {
    id: 'sig-buafoods-001',
    stockId: 'BUAFOODS',
    signalName: 'Expansion of Pasta Production Lines',
    signalCategory: 'Growth',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Strong',
    weight: 0.80,
    confidence: 'High',
    summary: 'Commissioned new high-speed pasta production lines in Port Harcourt, adding 120,000 MT capacity.',
    description: 'BUA Foods successfully completed construction and test runs for its pasta line expansion project. This expansion directly addresses the high domestic demand for cheap wheat alternative foods, widening the firm\'s market share and overall pricing leadership.',
    positiveImpact: 'Volume-driven revenue growth, margin improvement via unit cost efficiencies.',
    negativeImpact: 'Initial depreciation overheads might slightly drag immediate operating margins.',
    evidence: [
      'BUA Foods Board Press Statement June 20, 2026',
      'Site engineering handover report on Port Harcourt facility',
      'Projected annual revenue contribution of 28 Billion NGN'
    ],
    source: 'Commissioning Announcement',
    sourceType: 'Company Announcement',
    timestamp: Date.now() - 3600 * 1000 * 24 * 15,
    expiryDate: Date.now() + 3600 * 1000 * 24 * 365,
    importance: 'High',
    trend: 'Improving',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 90, status: 'Emerging', strength: 'Weak', value: 'Construction 80%', reason: 'Plant machinery imported.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 45, status: 'Emerging', strength: 'Moderate', value: 'Construction 95%', reason: 'Testing and dry runs initiated.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 15, status: 'Positive', strength: 'Strong', value: 'Operational', reason: 'Commercial sales commenced.' }
    ],
    tags: ['Capacity-Expansion', 'Staple-Food', 'Revenue-Driver'],
    isActive: true,
    futureReasoningFields: {
      expectedRevenueUpside: '₦28B'
    },
    lastUpdated: Date.now() - 3600 * 1000 * 24 * 15,
    relationships: [
      {
        targetSignalId: 'sig-buafoods-002',
        relationType: 'supports',
        description: 'New pasta capacity directly improves operational efficiency scores and overall quality indicators.'
      }
    ]
  },
  {
    id: 'sig-buafoods-002',
    stockId: 'BUAFOODS',
    signalName: 'High Quality Earnings Score',
    signalCategory: 'Quality',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Very Strong',
    weight: 0.88,
    confidence: 'Very High',
    summary: 'Cash-flow conversion ratio stands at 94%, proving high quality of net operating earnings.',
    description: 'Analysis of BUA Foods\' cash flow statements indicates that reported net profits are fully backed by physical cash generated from sales, rather than book-accrued receivables. This highlights incredible demand and immediate payments from distributors.',
    positiveImpact: 'Extremely clean working capital flow, enabling uninterrupted dividend payment capabilities.',
    negativeImpact: 'May indicate lack of distributor credit expansion, restricting potential small-retailer growth.',
    evidence: [
      'Cash flow statement audit (Net Operating Cash / Operating Income = 94.2%)',
      'Distributor pre-payment registry ledger',
      'Shariah debt-to-equity ratio low at 8.6%'
    ],
    source: 'Annual Audited Financial Accounts',
    sourceType: 'Annual Report',
    timestamp: Date.now() - 3600 * 1000 * 24 * 40,
    expiryDate: Date.now() + 3600 * 1000 * 24 * 120,
    importance: 'Critical',
    trend: 'Stable',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 120, status: 'Positive', strength: 'Very Strong', value: '92%', reason: 'Accrual validation.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 40, status: 'Positive', strength: 'Very Strong', value: '94%', reason: 'Full fiscal year audit complete.' }
    ],
    tags: ['Cash-Flow', 'Earnings-Quality', 'Corporate-Health'],
    isActive: true,
    futureReasoningFields: {
      earningsSustainabilityIndex: 9.8
    },
    lastUpdated: Date.now() - 3600 * 1000 * 24 * 10,
    relationships: []
  },

  // Jaiz Bank (JAIZBANK)
  {
    id: 'sig-jaizbank-001',
    stockId: 'JAIZBANK',
    signalName: 'Premier AAA Rating Upgrade',
    signalCategory: 'Corporate Actions',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Very Strong',
    weight: 0.92,
    confidence: 'Very High',
    summary: 'Rating agency Agusto & Co. upgraded Jaiz Bank credit profile to BBB+ with stable outlook.',
    description: 'The premier credit rating agency upgraded Jaiz Bank, referencing excellent capital adequacy, zero non-compliant financial exposures, highly stable deposit franchise, and industry-leading return on equity (ROE >22%). This underscores Jaiz Bank\'s massive safety status.',
    positiveImpact: 'Reduces costs of secondary funding and improves institutional confidence for syndication.',
    negativeImpact: 'No direct negative impact.',
    evidence: [
      'Agusto & Co Rating Release Press Circular',
      'Capital Adequacy Ratio audited at 19.8% (Central Bank threshold: 10%)',
      'Shariah compliance audit committee endorsement'
    ],
    source: 'Credit Rating Agency Report',
    sourceType: 'News',
    timestamp: Date.now() - 3600 * 1000 * 24 * 4,
    expiryDate: Date.now() + 3600 * 1000 * 24 * 180,
    importance: 'Critical',
    trend: 'Improving',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 90, status: 'Neutral', strength: 'Strong', value: 'BBB', reason: 'Under review.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 4, status: 'Positive', strength: 'Very Strong', value: 'BBB+', reason: 'Upgrade released.' }
    ],
    tags: ['Credit-Rating', 'Jaiz-Compliance', 'Corporate-Audit'],
    isActive: true,
    futureReasoningFields: {
      capitalAdequacyRatio: '19.8%'
    },
    lastUpdated: Date.now() - 3600 * 1000 * 2,
    relationships: []
  },
  {
    id: 'sig-jaizbank-002',
    stockId: 'JAIZBANK',
    signalName: '100% Halal Board Governance Audit',
    signalCategory: 'Shariah',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Very Strong',
    weight: 0.95,
    confidence: 'Very High',
    summary: 'Shariah Advisory Board confirmed complete absence of non-permissible interest revenues.',
    description: 'The Shariah Advisory Board issued its annual compliance verdict. Over 100% of banking income arose from ethical Islamic finance frameworks (Murabaha, Ijara, Mudharabah). Non-permissible purifying income stands at 0%, the clean benchmark of West Africa.',
    positiveImpact: 'Reinforces premier status for strict Islamic endowments and ultra-high-net-worth ethical funds.',
    negativeImpact: 'Prevents participation in conventional secondary credit markets, limiting liquidity adjustments.',
    evidence: [
      'Jaiz Bank Shariah Advisory Board Annual Audit Report June 30, 2026',
      'Purifying cash allocations logged at zero',
      'Debt-to-equity ratio verified at 0.0%'
    ],
    source: 'Shariah Advisory Board Certification',
    sourceType: 'Corporate Filing',
    timestamp: Date.now() - 3600 * 1000 * 24 * 5,
    expiryDate: Date.now() + 3600 * 1000 * 24 * 365,
    importance: 'Critical',
    trend: 'Stable',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 180, status: 'Positive', strength: 'Very Strong', value: '100% Compliant', reason: 'Audit cycle standard.' }
    ],
    tags: ['Shariah-Audit', 'Ethical-Banking', 'AAOIFI-Permissible'],
    isActive: true,
    futureReasoningFields: {
      shariahAdvisorySigs: ['Dr. Ibrahim Al-Azhari', 'Prof. Usman Danfodio']
    },
    lastUpdated: Date.now() - 3600 * 1000 * 5,
    relationships: [
      {
        targetSignalId: 'sig-jaizbank-001',
        relationType: 'reinforces',
        description: 'Pristine Shariah compliance reduces regulatory and reputational risk, supporting high credit ratings.'
      }
    ]
  },

  // NASCON Allied Industries (NASCON)
  {
    id: 'sig-nascon-001',
    stockId: 'NASCON',
    signalName: 'Logistics Cost Volatility Pressure',
    signalCategory: 'Risk',
    signalType: 'Negative',
    status: 'Negative',
    strength: 'Strong',
    weight: 0.72,
    confidence: 'High',
    summary: 'Rising diesel prices and truck fleet repairs increased distribution expenses by 14%.',
    description: 'As a nationwide distributor of refined culinary salt and industrial seasoning, NASCON is heavily exposed to local freight costs. Rising diesel deregulation pricing and truck replacement parts overheads have created structural margin compression.',
    positiveImpact: 'Drives internal restructuring and transition to outsourced rail logistics.',
    negativeImpact: 'Shrinks near-term gross profit margins by 3.2 percentage points.',
    evidence: [
      'NASCON Allied Q1 logistics supplementary report',
      'Local diesel price tracker (national average increase of 18% QoQ)',
      'Freight cost line item expanded from 4.1B NGN to 4.7B NGN'
    ],
    source: 'Quarterly Operating Report Supplement',
    sourceType: 'Quarterly Report',
    timestamp: Date.now() - 3600 * 1000 * 24 * 25,
    expiryDate: Date.now() + 3600 * 1000 * 24 * 90,
    importance: 'Medium',
    trend: 'Declining',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 60, status: 'Neutral', strength: 'Weak', value: 'Marginal fuel adjustments', reason: 'Initial diesel fluctuations.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 25, status: 'Negative', strength: 'Strong', value: '14% Distribution cost spike', reason: 'Fleet maintenance cycle overlapping.' }
    ],
    tags: ['Logistics-Risk', 'Margin-Pressure', 'Fuel-Inflation'],
    isActive: true,
    futureReasoningFields: {
      logisticsCostToRevenueRatio: '18.2%'
    },
    lastUpdated: Date.now() - 3600 * 1000 * 24 * 25,
    relationships: []
  },

  // Okomu Oil Palm (OKOMUOIL)
  {
    id: 'sig-okomuoil-001',
    stockId: 'OKOMUOIL',
    signalName: 'Crude Palm Oil Import Restriction Benefit',
    signalCategory: 'Macro',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Very Strong',
    weight: 0.88,
    confidence: 'High',
    summary: 'Central Bank tariffs and exchange limits on palm oil imports protect domestic pricing power.',
    description: 'The federal government\'s persistent protectionist tariff policies on crude palm oil (CPO) imports ensure that local producers like Okomu Oil sell 100% of their refined agricultural output at a heavy local price premium, insulated from Southeast Asian supply dumps.',
    positiveImpact: 'Guarantees robust local buyer queues, maintains peak domestic pricing power.',
    negativeImpact: 'Invites structural local regulatory scrutiny and potential domestic price caps.',
    evidence: [
      'Federal Ministry of Agriculture import restriction guide 2026',
      'Local vs Global CPO price premium tracking (+22% premium)',
      'Okomu CPO inventory turnover ratio improved to 8.2x'
    ],
    source: 'Federal Trade and Import Guidelines',
    sourceType: 'News',
    timestamp: Date.now() - 3600 * 1000 * 24 * 30,
    expiryDate: Date.now() + 3600 * 1000 * 24 * 365,
    importance: 'Critical',
    trend: 'Stable',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 90, status: 'Positive', strength: 'Very Strong', value: 'Active Restrictions', reason: 'Tariff regime sustained.' }
    ],
    tags: ['Protectionist-Tariff', 'Agricultural-CPO', 'Pricing-Power'],
    isActive: true,
    futureReasoningFields: {
      domesticPricePremium: '22%'
    },
    lastUpdated: Date.now() - 3600 * 1000 * 24 * 30,
    relationships: []
  },

  // Portfolio level signals (PORTFOLIO)
  {
    id: 'sig-portfolio-001',
    stockId: 'PORTFOLIO',
    signalName: 'Extreme Single-Asset Concentration Alert',
    signalCategory: 'Portfolio',
    signalType: 'Negative',
    status: 'Negative',
    strength: 'Very Strong',
    weight: 0.95,
    confidence: 'Very High',
    summary: 'DANGCEM allocation reached 26.2%, breaching maximum client diversification policy ceiling.',
    description: 'A quantitative compliance audit of active client portfolio allocations reveals that Dangote Cement PLC represents 26.2% of total capital value. This exceeds the maximum single-asset threshold (set strictly at 15% - 25% across conservative frameworks), exposing the client to heavy firm-specific shocks.',
    positiveImpact: 'Higher asset returns inflate absolute portfolio value in bull market runs.',
    negativeImpact: 'Critical concentration risk, increases vulnerability to cement sector downturns, and violates defensive mandate.',
    evidence: [
      'Amanah Client Allocation engine output',
      'Maximum single-asset limit breach (Alloc: 26.2% vs Limit: 25.0%)',
      'Portfolio-wide sector allocation: Industrial Goods represents 42.1%'
    ],
    source: 'Amanah Client Portfolio Engine',
    sourceType: 'Portfolio Analysis',
    timestamp: Date.now() - 3600 * 1000 * 2, // 2 hours ago
    expiryDate: Date.now() + 3600 * 1000 * 24 * 15,
    importance: 'Critical',
    trend: 'Declining',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 10, status: 'Neutral', strength: 'Weak', value: '24.1%', reason: 'Approaching warning bounds.' },
      { timestamp: Date.now() - 3600 * 1000 * 2, status: 'Negative', strength: 'Very Strong', value: '26.2%', reason: 'Limit breached due to price rally.' }
    ],
    tags: ['Portfolio-Risk', 'Diversification-Breach', 'Compliance-Alert'],
    isActive: true,
    futureReasoningFields: {
      suggestedRebalanceAmount: '₦1.2 Million out of DANGCEM'
    },
    lastUpdated: Date.now() - 3600 * 1000 * 2,
    relationships: [
      {
        targetSignalId: 'sig-dangcem-001',
        relationType: 'reduces',
        description: 'Overweight portfolio status reduces the overall decision confidence and suggested capital weights for new DANGCEM buys.'
      }
    ]
  },
  {
    id: 'sig-portfolio-002',
    stockId: 'PORTFOLIO',
    signalName: 'Excellent Shariah Purity Ratio',
    signalCategory: 'Portfolio',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Very Strong',
    weight: 0.98,
    confidence: 'Very High',
    summary: 'Portfolio-wide non-permissible purifying income calculated at an exceptional 0.22% ratio.',
    description: 'The overall consolidated Shariah compliance auditing module processed the weighted activities of all client holdings. The entire active portfolio holds a 0.22% ratio of purification cash, comfortably below the global AAOIFI maximum ceiling of 5%. This represents top-tier ethical performance.',
    positiveImpact: 'Saves purification effort, ensures ultimate tranquility for endowments, and fits strict sovereign wealth compliance.',
    negativeImpact: 'No negative impact.',
    evidence: [
      'Amanah Shariah Auditing compilation ledger',
      'Weighted average interest incomes across DANGCEM, MTNN, BUAFOODS, JAIZBANK',
      'Total purified capital required: ₦4,510 NGN'
    ],
    source: 'Amanah Client Portfolio Engine',
    sourceType: 'Portfolio Analysis',
    timestamp: Date.now() - 3600 * 1000 * 24 * 2,
    expiryDate: Date.now() + 3600 * 1000 * 24 * 30,
    importance: 'Critical',
    trend: 'Stable',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 30, status: 'Positive', strength: 'Very Strong', value: '0.24%', reason: 'Initial calculation cycle.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 2, status: 'Positive', strength: 'Very Strong', value: '0.22%', reason: 'Audit reconciled.' }
    ],
    tags: ['Ethical-Purity', 'Portfolio-Audit', 'AAOIFI-Permissible'],
    isActive: true,
    futureReasoningFields: {
      purificationRequiredNGN: 4510
    },
    lastUpdated: Date.now() - 3600 * 1000 * 24 * 2,
    relationships: []
  },
  {
    id: 'sig-portfolio-003',
    stockId: 'PORTFOLIO',
    signalName: 'Improving Dividend Yield Forecast',
    signalCategory: 'Dividend',
    signalType: 'Positive',
    status: 'Positive',
    strength: 'Strong',
    weight: 0.78,
    confidence: 'High',
    summary: 'Consolidated weighted yield forecast rises to 5.4% based on stable food and cement payouts.',
    description: 'Driven by recent capacity commissionings at BUA Foods, solid cash generation at Okomu Oil, and consistent cash dividends from Jaiz Bank, the portfolio-wide expected dividend cash-flow generation has ticked upwards, expanding incoming defensive liquidity.',
    positiveImpact: 'Accelerates incoming cash balance for compounding reinvestment or active client withdrawals.',
    negativeImpact: 'Increases portfolio sensitivity to corporate earnings fluctuations.',
    evidence: [
      'Weighted dividend model outputs',
      'Q2 announcements of interim dividend guidance',
      'Expected portfolio annual cash yield: 5.4%'
    ],
    source: 'Amanah Client Portfolio Engine',
    sourceType: 'Portfolio Analysis',
    timestamp: Date.now() - 3600 * 1000 * 24 * 6,
    expiryDate: Date.now() + 3600 * 1000 * 24 * 90,
    importance: 'Medium',
    trend: 'Improving',
    historicalValues: [
      { timestamp: Date.now() - 3600 * 1000 * 24 * 60, status: 'Positive', strength: 'Moderate', value: '5.1%', reason: 'Historical projection base.' },
      { timestamp: Date.now() - 3600 * 1000 * 24 * 6, status: 'Positive', strength: 'Strong', value: '5.4%', reason: 'Updated dividend metrics.' }
    ],
    tags: ['Dividend-Yield', 'Passive-Income', 'Portfolio-Performance'],
    isActive: true,
    futureReasoningFields: {},
    lastUpdated: Date.now() - 3600 * 1000 * 24 * 6,
    relationships: []
  }
];
