import { 
  KnowledgeEvent, 
  KnowledgeRelationship, 
  ConvictionHistoryPoint, 
  ThesisHistoryVersion, 
  LessonItem 
} from '../types/knowledge.types';

// Anchor timestamps relative to a base date
const DAYS_AGO = (days: number) => Date.now() - days * 24 * 60 * 60 * 1000;

export const mockKnowledgeEvents: KnowledgeEvent[] = [
  {
    id: 'KE-001',
    eventType: 'Signal Triggered',
    entityType: 'Signal',
    entityId: 'SIG-DANGCEM-01',
    timestamp: DAYS_AGO(14),
    title: 'Dangote Cement: FX Stabilization Signal Triggered',
    summary: 'Macro stabilization signal triggered as Dangote Cement announces localized sourcing of all energy inputs.',
    details: 'The transition from imported natural gas and coal to domestic biofuels and limestone fuel substitutes significantly insulates manufacturing cost of sales from parallel market currency volatility. Model projections adjust margins upward by +4.2%.',
    source: 'NGX Regulatory Filing & Energy Shift Roadmap v3',
    importance: 'High',
    confidence: 'High',
    relatedSignals: ['SIG-DANGCEM-01'],
    relatedRecovery: ['REC-DANGCEM-102'],
    relatedDecision: ['DEC-DANGCEM-005'],
    tags: ['Energy-Shift', 'FX-Defense', 'Local-Sourcing'],
    createdBy: 'Sensory Ingestion Engine',
    futureReferences: ['SHARIAH_SCHOLAR', 'QUANT_ANALYST']
  },
  {
    id: 'KE-002',
    eventType: 'Recovery Updated',
    entityType: 'Recovery',
    entityId: 'DANGCEM',
    timestamp: DAYS_AGO(13),
    title: 'Dangote Cement Recovery Audit Score Recalibrated',
    summary: 'The active recovery score has increased from 68% to 82% following verified balance sheet de-leveraging.',
    details: 'In compliance with non-interest guidelines, the Shariah compliance board audited Dangote Cements interest-bearing debt ratio. A pay-down of NGN 42B in high-rate commercial papers has successfully driven the total interest-bearing debt / assets ratio to 14.5%, well within the strict 33% threshold.',
    source: 'Amanah Capital Audit Logs',
    importance: 'High',
    confidence: 'Very High',
    relatedSignals: ['SIG-DANGCEM-01'],
    relatedRecovery: ['REC-DANGCEM-102'],
    tags: ['Recovery-Recalibration', 'Audit-Trace', 'Prudence-Verify'],
    createdBy: 'Explainability System',
    futureReferences: ['SHARIAH_SCHOLAR', 'MACRO_RISK']
  },
  {
    id: 'KE-003',
    eventType: 'Decision Vector Shifted',
    entityType: 'Decision',
    entityId: 'DANGCEM',
    timestamp: DAYS_AGO(12),
    title: 'Dangote Cement Decision Shifted to STRONG BUY',
    summary: 'Decision Engine has upgraded DANGCEM from Hold to Strong Buy based on the convergence of FX resilience and Shariah compliance.',
    details: 'With debt structures de-risked and energy cost centers insulated, the capital safety profile of DANGCEM has moved from an amber alert to a pristine green. Valuation models support an intrinsic value target of NGN 640 per share, offering a 38% margin of safety.',
    source: 'Decision Engine Core',
    importance: 'Critical',
    confidence: 'High',
    relatedSignals: ['SIG-DANGCEM-01'],
    relatedRecovery: ['REC-DANGCEM-102'],
    relatedDecision: ['DEC-DANGCEM-005'],
    tags: ['Upgrade-Trigger', 'Strong-Buy', 'Fiduciary-Approve'],
    createdBy: 'Decision Engine',
    futureReferences: ['MACRO_RISK', 'QUANT_ANALYST']
  },
  {
    id: 'KE-004',
    eventType: 'Portfolio Allocation Adjusted',
    entityType: 'Portfolio',
    entityId: 'DANGCEM',
    timestamp: DAYS_AGO(11),
    title: 'Dangote Cement Portfolio Target Allocation Injected',
    summary: 'Amanah Active Growth Portfolio has increased weight in Dangote Cement from 4.5% to 8.0%.',
    details: 'The portfolio deployment manager executed buy orders to rebalance the portfolio, displacing lower-conviction holdings with the newly upgraded high-safety holding. Capital was drawn from temporary cash reserves.',
    source: 'Portfolio Manager Dashboard',
    importance: 'Critical',
    confidence: 'Very High',
    relatedPortfolio: ['PORTFOLIO_ACTIVE_01'],
    tags: ['Rebalancing', 'Allocation-Bump', 'Active-Growth'],
    createdBy: 'Portfolio Execution Service',
    futureReferences: ['QUANT_ANALYST']
  },
  {
    id: 'KE-005',
    eventType: 'Corporate Action Logged',
    entityType: 'Stock',
    entityId: 'DANGCEM',
    timestamp: DAYS_AGO(6),
    title: 'Dangote Cement Dividend Distribution Declared',
    summary: 'NGN 30.00 cash dividend per share declared, represents a highly attractive 5.8% yield at current market price.',
    details: 'The proposed dividend is entirely backed by free cash flow and complies with ethical earnings distribution rules. The ex-dividend date is scheduled for August 12, 2026.',
    source: 'NGX Official Press Release',
    importance: 'Medium',
    confidence: 'Very High',
    relatedCorporateActions: ['DIV-DANGCEM-2026'],
    tags: ['Dividend', 'Cash-Flow', 'Corporate-Event'],
    createdBy: 'Sensory Ingestion Engine'
  },
  {
    id: 'KE-006',
    eventType: 'Signal Triggered',
    entityType: 'Signal',
    entityId: 'SIG-MTNN-02',
    timestamp: DAYS_AGO(10),
    title: 'MTN Nigeria Infrastructure Lease Review',
    summary: 'Infrastructure lease negotiations with IHS Towers finalized, easing long-term capital expenditure anxiety.',
    details: 'The restructured lease terms shift a portion of indexation from USD to local currency (NGN), severely reducing MTNNs FX exposure on operational cell towers. The operational margin stress forecasts have been adjusted favorably.',
    source: 'MTN IR Presentation / Communications Analyst',
    importance: 'Medium',
    confidence: 'High',
    relatedSignals: ['SIG-MTNN-02'],
    tags: ['Lease-Restructuring', 'FX-Alleviation', 'Infrastructure'],
    createdBy: 'Sensory Ingestion Engine'
  },
  {
    id: 'KE-007',
    eventType: 'Recovery Updated',
    entityType: 'Recovery',
    entityId: 'MTNN',
    timestamp: DAYS_AGO(9),
    title: 'MTNN Recovery Score Upward Adjust',
    summary: 'MTNN Recovery Index rises to 71% (previously 61%) due to successful local-currency transition of tower leases.',
    details: 'Capital recovery modeling indicates that the probability of permanent capital loss in MTN Nigeria is drastically lowered. Working capital pressures have eased, leading to a major recovery boost.',
    source: 'Amanah Capital Audit Logs',
    importance: 'High',
    confidence: 'High',
    relatedSignals: ['SIG-MTNN-02'],
    tags: ['Recovery-Rise', 'Capital-Protection', 'Working-Capital'],
    createdBy: 'Explainability System'
  },
  {
    id: 'KE-008',
    eventType: 'Decision Vector Shifted',
    entityType: 'Decision',
    entityId: 'MTNN',
    timestamp: DAYS_AGO(8),
    title: 'MTNN Upgraded to ACCUMULATE from Hold',
    summary: 'Decision Engine has updated MTN Nigeria rating to Accumulate to capture long-term structural value.',
    details: 'Strategic data confirms MTNN is recovering from the historical FX devaluations that plagued the telecom sector. Capital expenditure is now fully accounted for, justifying accumulation below NGN 195.',
    source: 'Decision Engine Core',
    importance: 'High',
    confidence: 'High',
    tags: ['Upgrade', 'Accumulate', 'Telecom-Shift'],
    createdBy: 'Decision Engine'
  },
  {
    id: 'KE-009',
    eventType: 'Corporate Action Logged',
    entityType: 'Stock',
    entityId: 'MTNN',
    timestamp: DAYS_AGO(2),
    title: 'MTN Nigeria Regulatory Frequency License Approved',
    summary: 'NCC renews spectrum licenses for 10 years, securing operational continuity.',
    details: 'The regulatory hazard index drops to near zero as the regulatory authority formally signs off the spectrum renewal. This stabilizes the long-term cash flow models.',
    source: 'NCC Official Gazeteer',
    importance: 'High',
    confidence: 'Very High',
    tags: ['Regulatory-Approve', 'Licensing', 'Compliance-Pass'],
    createdBy: 'Sensory Ingestion Engine'
  },
  {
    id: 'KE-010',
    eventType: 'Signal Triggered',
    entityType: 'Signal',
    entityId: 'SIG-NESTLE-05',
    timestamp: DAYS_AGO(18),
    title: 'Nestle Nigeria Capital Inflow Warning',
    summary: 'Nestle Nigeria faces short-term working capital stress due to heightened raw material input cost inflation.',
    details: 'Global cocoa and sugar costs have increased on-shelf manufacturing costs by +18%, creating operational pressure that will likely depress margins in the coming quarter.',
    source: 'Commodity Index Data Feed',
    importance: 'High',
    confidence: 'High',
    relatedSignals: ['SIG-NESTLE-05'],
    tags: ['Margin-Squeeze', 'Raw-Material-Alert', 'Inflation'],
    createdBy: 'Sensory Ingestion Engine'
  },
  {
    id: 'KE-011',
    eventType: 'Decision Vector Shifted',
    entityType: 'Decision',
    entityId: 'NESTLE',
    timestamp: DAYS_AGO(17),
    title: 'Nestle Nigeria Downgraded to UNDERWEIGHT / REDUCE',
    summary: 'Portfolio committee reduces targets as margin squeeze triggers prudential exit rules.',
    details: 'Because Shariah screening requires maintaining positive working capital margins and low debt, the margin squeeze increases Nestle Nigerias risk score. Target allocation has been lowered to prevent unnecessary capital depletion.',
    source: 'Decision Engine Core',
    importance: 'High',
    confidence: 'Very High',
    tags: ['Downgrade', 'Reduce', 'Prudence-Rule'],
    createdBy: 'Decision Engine'
  },
  {
    id: 'KE-012',
    eventType: 'Portfolio Allocation Adjusted',
    entityType: 'Portfolio',
    entityId: 'PORTFOLIO',
    timestamp: DAYS_AGO(16),
    title: 'Amanah Active Portfolio Diversification Boosted',
    summary: 'Active reduction of consumer staples exposure in favor of infrastructure cement and telecom anchors.',
    details: 'Cash freed from Nestle Nigeria downgrade was safely routed into Dangote Cement, improving diversification and lifting the overall portfolio Shariah rating to its highest rating in 3 quarters.',
    source: 'Portfolio Manager Dashboard',
    importance: 'High',
    confidence: 'Very High',
    tags: ['Diversification', 'Risk-Pruning', 'Portfolio-Optimization'],
    createdBy: 'Portfolio Execution Service'
  },
  {
    id: 'KE-013',
    eventType: 'Watchlist Event',
    entityType: 'Stock',
    entityId: 'GTCO',
    timestamp: DAYS_AGO(5),
    title: 'GTCO Added to Strategic Non-Interest Watchlist',
    summary: 'Added GTCO as they launch their dedicated Shariah-compliant retail window.',
    details: 'Guaranty Trust Holding Company has announced the formal launch of its ethical, non-interest banking subsidiary. The platform is monitoring their balance sheet segmentation closely to identify Halal revenue streams suitable for compliance screening.',
    source: 'User Watchlist Command',
    importance: 'Medium',
    confidence: 'High',
    tags: ['Watchlist-Add', 'Ethical-Banking', 'Financial-Inclusion'],
    createdBy: 'User Operator'
  },
  {
    id: 'KE-014',
    eventType: 'Thesis Modified',
    entityType: 'Stock',
    entityId: 'DANGCEM',
    timestamp: DAYS_AGO(13),
    title: 'Dangote Cement Investment Thesis Fully Upgraded',
    summary: 'Bull thesis points expanded to emphasize total independent power generation capabilities.',
    details: 'The bull thesis now highlights Dangote Cements complete fuel independence, mitigating risks associated with the public grid or national gas pipeline disruptions. This makes them a highly resilient industrial compounder.',
    source: 'Explainability System Research Notes',
    importance: 'Medium',
    confidence: 'Very High',
    tags: ['Thesis-Refine', 'Energy-Independence', 'Industrial-Giant'],
    createdBy: 'Explainability System'
  },
  {
    id: 'KE-015',
    eventType: 'Lessons Identified',
    entityType: 'General',
    entityId: 'LESSON-001',
    timestamp: DAYS_AGO(15),
    title: 'Amanah Lesson Logged: Cocoa Inflation Exposure',
    summary: 'A lesson is identified in ignoring commodity input warnings on Nestle, showing we must prune exposure earlier.',
    details: 'We failed to reduce raw materials exposure early in Q1 despite predictive cocoa price signals. The Lesson Engine has logged this to automatically trigger a portfolio alert if any raw ingredient input spikes more than +15% over a 30-day period.',
    source: 'Lessons Engine Audit System',
    importance: 'High',
    confidence: 'High',
    tags: ['Lessons', 'Prudence', 'Commodity-Hedging'],
    createdBy: 'Lessons Engine'
  }
];

export const mockKnowledgeRelationships: KnowledgeRelationship[] = [
  {
    sourceId: 'KE-001',
    targetId: 'KE-002',
    relationship: 'improves',
    description: 'Energy self-sufficiency directly improves the debt pay-down capability and Shariah margin safety.'
  },
  {
    sourceId: 'KE-002',
    targetId: 'KE-003',
    relationship: 'triggeredBy',
    description: 'The transition of the recovery score into the pristine zone (82%) triggered the Strong Buy upgrade.'
  },
  {
    sourceId: 'KE-003',
    targetId: 'KE-004',
    relationship: 'causedBy',
    description: 'The Strong Buy decision upgrade caused the active portfolio allocation to double to 8%.'
  },
  {
    sourceId: 'KE-004',
    targetId: 'KE-005',
    relationship: 'relatedTo',
    description: 'The increased allocation positioning occurred right before the highly lucrative NGN 30.00 dividend declaration.'
  },
  {
    sourceId: 'KE-006',
    targetId: 'KE-007',
    relationship: 'supports',
    description: 'Tower lease FX restructuring supports the positive shift in MTNNs capital recovery safety parameters.'
  },
  {
    sourceId: 'KE-007',
    targetId: 'KE-008',
    relationship: 'dependsOn',
    description: 'The Accumulate decision relies heavily on MTNN maintaining its recovery score above the 70% support threshold.'
  },
  {
    sourceId: 'KE-010',
    targetId: 'KE-011',
    relationship: 'contradicts',
    description: 'High input raw ingredient inflation directly contradicts Nestles long-term dividend distribution thesis.'
  },
  {
    sourceId: 'KE-011',
    targetId: 'KE-012',
    relationship: 'triggeredBy',
    description: 'Reducing Nestle exposure triggered the active re-allocation of cash to top-tier cement holdings.'
  },
  {
    sourceId: 'KE-015',
    targetId: 'KE-010',
    relationship: 'relatedTo',
    description: 'This operational lesson is linked directly to Nestle input cost warnings and the subsequent margin crash.'
  }
];

export const mockConvictionHistory: ConvictionHistoryPoint[] = [
  // Dangote Cement - Conviction Rising
  { timestamp: DAYS_AGO(20), stockId: 'DANGCEM', convictionScore: 60, confidenceScore: 65, recoveryScore: 58, decisionScore: 60 },
  { timestamp: DAYS_AGO(15), stockId: 'DANGCEM', convictionScore: 62, confidenceScore: 70, recoveryScore: 68, decisionScore: 62 },
  { timestamp: DAYS_AGO(12), stockId: 'DANGCEM', convictionScore: 85, confidenceScore: 88, recoveryScore: 82, decisionScore: 90 },
  { timestamp: DAYS_AGO(6),  stockId: 'DANGCEM', convictionScore: 88, confidenceScore: 92, recoveryScore: 84, decisionScore: 90 },
  { timestamp: DAYS_AGO(0),  stockId: 'DANGCEM', convictionScore: 90, confidenceScore: 94, recoveryScore: 85, decisionScore: 95 },

  // MTN Nigeria - Steady Recovery
  { timestamp: DAYS_AGO(20), stockId: 'MTNN', convictionScore: 50, confidenceScore: 55, recoveryScore: 48, decisionScore: 50 },
  { timestamp: DAYS_AGO(15), stockId: 'MTNN', convictionScore: 52, confidenceScore: 58, recoveryScore: 61, decisionScore: 50 },
  { timestamp: DAYS_AGO(10), stockId: 'MTNN', convictionScore: 68, confidenceScore: 75, recoveryScore: 71, decisionScore: 70 },
  { timestamp: DAYS_AGO(5),  stockId: 'MTNN', convictionScore: 72, confidenceScore: 78, recoveryScore: 73, decisionScore: 75 },
  { timestamp: DAYS_AGO(0),  stockId: 'MTNN', convictionScore: 75, confidenceScore: 80, recoveryScore: 75, decisionScore: 78 },

  // Nestle Nigeria - Under Strain
  { timestamp: DAYS_AGO(20), stockId: 'NESTLE', convictionScore: 70, confidenceScore: 72, recoveryScore: 68, decisionScore: 70 },
  { timestamp: DAYS_AGO(18), stockId: 'NESTLE', convictionScore: 68, confidenceScore: 70, recoveryScore: 65, decisionScore: 65 },
  { timestamp: DAYS_AGO(15), stockId: 'NESTLE', convictionScore: 45, confidenceScore: 68, recoveryScore: 50, decisionScore: 40 },
  { timestamp: DAYS_AGO(10), stockId: 'NESTLE', convictionScore: 42, confidenceScore: 60, recoveryScore: 48, decisionScore: 35 },
  { timestamp: DAYS_AGO(0),  stockId: 'NESTLE', convictionScore: 38, confidenceScore: 55, recoveryScore: 44, decisionScore: 30 }
];

export const mockThesisHistory: ThesisHistoryVersion[] = [
  {
    id: 'TH-DANGCEM-01',
    stockId: 'DANGCEM',
    timestamp: DAYS_AGO(30),
    version: 'v1.0.0',
    bullPoints: [
      'Infrastructural dominance in West Africa with over 51% regional market share.',
      'Strong historical cash flow yielding robust payouts.'
    ],
    bearPoints: [
      'Interest-bearing debt levels elevated following expansion phases.',
      'Susceptibility to heavy diesel price volatility.'
    ],
    neutralPoints: [
      'Cement demand tracks regional GDP growth at ~3.5% annually.'
    ],
    modifiedReason: 'Initial stock initiation and structural rating placement.'
  },
  {
    id: 'TH-DANGCEM-02',
    stockId: 'DANGCEM',
    timestamp: DAYS_AGO(13),
    version: 'v1.1.0',
    bullPoints: [
      'Infrastructural dominance in West Africa with over 51% regional market share.',
      'Strong historical cash flow yielding robust payouts.',
      '100% independent fuel capabilities utilizing domestic agricultural bio-wastes.',
      'Debt compliance ratio drops below 15% due to proactive commercial paper paydown.'
    ],
    bearPoints: [
      'Minor regional regulatory risk regarding export taxation rules.'
    ],
    neutralPoints: [
      'National housing shortfall guarantees persistent domestic off-takers.'
    ],
    modifiedReason: 'Fossil fuel substitution upgrade and Shariah compliance debt paydown verification.'
  },
  {
    id: 'TH-MTNN-01',
    stockId: 'MTNN',
    timestamp: DAYS_AGO(30),
    version: 'v1.0.0',
    bullPoints: [
      'Unrivaled voice and data network leadership across rural regions.',
      'Moat in mobile money license (MoMo PSB) capturing the unbanked sector.'
    ],
    bearPoints: [
      'Severe FX-indexed tower lease liabilities.',
      'Regulatory pressure regarding spectrum pricing.'
    ],
    neutralPoints: [
      'Data traffic consumption continues to grow at double digits.'
    ],
    modifiedReason: 'Initiated rating under FX exposure headwinds.'
  },
  {
    id: 'TH-MTNN-02',
    stockId: 'MTNN',
    timestamp: DAYS_AGO(9),
    version: 'v1.1.0',
    bullPoints: [
      'Unrivaled voice and data network leadership across rural regions.',
      'Moat in mobile money license (MoMo PSB) capturing the unbanked sector.',
      'Tower lease contract restructured with USD indexed caps to prevent devaluation spikes.'
    ],
    bearPoints: [
      'High replacement costs of imported 5G equipment.'
    ],
    neutralPoints: [
      'Data traffic consumption continues to grow at double digits.'
    ],
    modifiedReason: 'Tower lease contract restructuring with IHS Towers completed.'
  }
];

export const mockLessons: LessonItem[] = [
  {
    id: 'LS-001',
    title: 'Lagging Macro Commodity Warning Signals',
    description: 'Retrospective audit of Nestle Nigeria exposure indicates we delayed reducing our position size by 14 days following cocoa price breakouts.',
    category: 'Timing',
    timestamp: DAYS_AGO(15),
    associatedEntityId: 'NESTLE',
    lessonsLearned: [
      'Do not override programmatic commodity alarms based on historic brand strength.',
      'Input price triggers must directly link to capital safety ceilings.',
      'Fast-moving consumer goods holding positions should be strictly dynamic.'
    ],
    recommendationToAvoid: 'Holding large weights in FMCG stocks when regional raw ingredients inflation outpaces pricing power for more than two consecutive quarters.'
  },
  {
    id: 'LS-002',
    title: 'Diversification & Shariah Cohesion Alignment',
    description: 'Under-concentration in infrastructure cement previously left the portfolio exposed to consumer stock inflation vectors.',
    category: 'Diversification',
    timestamp: DAYS_AGO(11),
    associatedEntityId: 'DANGCEM',
    lessonsLearned: [
      'Uncorrelated cash flow streams are essential to ethical risk insulation.',
      'Infrastructure compounds capital on real asset backings, maintaining excellent value retention.',
      'Re-balancing can happen instantly when asset de-leveraging is verified.'
    ],
    recommendationToAvoid: 'Allowing the consumer staple sector weight to exceed financial services or hard infrastructure combined weighting during stagflationary regimes.'
  },
  {
    id: 'LS-003',
    title: 'Shariah Non-Interest Prudence Verified',
    description: 'Dangote Cements interest-bearing debt reduction confirms that ethical guidelines protect capital from interest-rate hike shocks.',
    category: 'Prudence',
    timestamp: DAYS_AGO(13),
    associatedEntityId: 'DANGCEM',
    lessonsLearned: [
      'Exiting highly leveraged businesses before rate-hike cycles creates massive downside defense.',
      'Compliance screening functions as a powerful leading safety filter, not just a moral check.'
    ],
    recommendationToAvoid: 'Treating Shariah debt-to-equity ratio limits purely as a passive regulatory hurdle rather than an active capital safety model.'
  }
];
