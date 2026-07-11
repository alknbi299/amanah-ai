/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExplanationObject, HoldingTheses, EvidenceSource } from '../types/explainability.types';

export const mockEvidenceSources: Record<string, EvidenceSource[]> = {
  DANGCEM: [
    {
      id: 'EV-DANG-001',
      title: 'Commercial Paper Retirement Filing',
      description: 'Official filing indicating successful settlement and retirement of N50 billion in short-term commercial debt papers.',
      sourceType: 'Regulatory Filing',
      date: Date.now() - 5 * 24 * 3600 * 1000,
      confidence: 'Very High',
      linkedSignals: ['SIG-DANG-TECH-01', 'SIG-DANG-FUND-02'],
      citationPlaceholder: 'NGX-F-2026-DANGCEM-CP-RETIRE'
    },
    {
      id: 'EV-DANG-002',
      title: 'Kiln Modernization Operational Report',
      description: 'Internal engineer audit verifying a 420 bps increase in capacity utilization following successful kiln upgrades in Ibese and Obajana plants.',
      sourceType: 'Audit Report',
      date: Date.now() - 12 * 24 * 3600 * 1000,
      confidence: 'High',
      linkedSignals: ['SIG-DANG-VAL-03'],
      citationPlaceholder: 'OPS-AUDIT-DANG-KILN-04'
    },
    {
      id: 'EV-DANG-003',
      title: 'Sub-National Transport Freight Survey',
      description: 'Regional logistic logistics survey tracking diesel and interstate tax rates across major Southwestern and Northern routes.',
      sourceType: 'Technical Telemetry',
      date: Date.now() - 2 * 24 * 3600 * 1000,
      confidence: 'Medium',
      linkedSignals: ['SIG-DANG-RISK-01'],
      citationPlaceholder: 'LOGI-SURV-2026-Q3'
    }
  ],
  MTNN: [
    {
      id: 'EV-MTNN-001',
      title: 'MoMo PSB Active Wallet Audit',
      description: 'Quarterly financial report certifying growth of active MoMo PSB wallets to 5.4 million, representing stable diversification of non-voice channels.',
      sourceType: 'Regulatory Filing',
      date: Date.now() - 8 * 24 * 3600 * 1000,
      confidence: 'Very High',
      linkedSignals: ['SIG-MTNN-FUND-01', 'SIG-MTNN-SHARIAH-01'],
      citationPlaceholder: 'CBN-MoMo-AUDIT-Q2-MTN'
    },
    {
      id: 'EV-MTNN-002',
      title: 'Telecom Infrastructure Lease Indexing Revision',
      description: 'Bilateral agreement minutes confirming lease cap indexation reduction to moderate site operational cost exposures.',
      sourceType: 'Audit Report',
      date: Date.now() - 15 * 24 * 3600 * 1000,
      confidence: 'High',
      linkedSignals: ['SIG-MTNN-VAL-01'],
      citationPlaceholder: 'LEASE-MTN-ATC-2026'
    }
  ],
  JAIZBANK: [
    {
      id: 'EV-JAIZ-001',
      title: 'Shariah Board Audit Resolution',
      description: 'Minutes from the Jaiz Bank Advisory Committee of Experts confirming 100% compliant asset allocations for retail deposits.',
      sourceType: 'Shariah Board Minute',
      date: Date.now() - 20 * 24 * 3600 * 1000,
      confidence: 'Very High',
      linkedSignals: ['SIG-JAIZ-SHARIAH-01'],
      citationPlaceholder: 'JAIZ-SHARIAH-ACE-2026-03'
    },
    {
      id: 'EV-JAIZ-002',
      title: 'Islamic Finance Asset Quality Log',
      description: 'Central Bank of Nigeria audit ledger verifying Jaiz Bank Non-Performing Finance (NPF) ratio contraction to 3.8%.',
      sourceType: 'Regulatory Filing',
      date: Date.now() - 6 * 24 * 3600 * 1000,
      confidence: 'Very High',
      linkedSignals: ['SIG-JAIZ-RISK-01', 'SIG-JAIZ-FUND-01'],
      citationPlaceholder: 'CBN-BSD-JAIZ-NPF-2026'
    }
  ]
};

export const mockHoldingTheses: Record<string, HoldingTheses> = {
  DANGCEM: {
    stockId: 'DANGCEM',
    bullThesis: {
      title: 'Deleveraging & Infrastructure Resurgence',
      points: [
        'Significant retirement of short-term debt relieves interest coverage ratio pressure.',
        'Dominant 60%+ market share protects product pricing power in high-inflation environments.',
        'Kiln modernization programs improve energy efficiency, reducing average fuel consumption costs.'
      ],
      confidence: 'High',
      evidenceSourceIds: ['EV-DANG-001', 'EV-DANG-002']
    },
    bearThesis: {
      title: 'Logistical Bottlenecks & FX Headwinds',
      points: [
        'Persistent Naira fluctuations inflate FX-linked spare parts import pricing.',
        'High interstate transportation costs continue to act as a significant margin friction.',
        'Industrial gas pricing volatility poses secondary operational expense risks.'
      ],
      confidence: 'Medium',
      evidenceSourceIds: ['EV-DANG-003']
    },
    neutralThesis: {
      title: 'Consolidated Valuation Defense',
      points: [
        'Market valuation hovers near historical median averages, reflecting balanced risk premiums.',
        'Sub-national infrastructural budgets act as a steady baseline support but prevent exponential growth.',
        'Corporate debt ratios are highly stable compared to industry competitors.'
      ],
      confidence: 'Very High',
      evidenceSourceIds: ['EV-DANG-001']
    }
  },
  MTNN: {
    stockId: 'MTNN',
    bullThesis: {
      title: 'Mobile Wallet Proliferation & Data Boom',
      points: [
        'Active MoMo wallets expanding rapidly, driving robust non-telecom service revenues.',
        'Data usage density continues to experience double-digit growth year-over-year.',
        'Tower lease renegotiations limit raw infrastructure expense compounding.'
      ],
      confidence: 'Very High',
      evidenceSourceIds: ['EV-MTNN-001', 'EV-MTNN-002']
    },
    bearThesis: {
      title: 'Compliance Burdens & Site Maintenance Overhead',
      points: [
        'Mandatory biometric updates and identification linkages restrict overall subscriber expansion room.',
        'Sovereign electricity grid fluctuations increase diesel backup power costs on remote tower grids.',
        'Capital expenditures remain heavily intensive, reducing immediate free cash flow yields.'
      ],
      confidence: 'High',
      evidenceSourceIds: ['EV-MTNN-002']
    },
    neutralThesis: {
      title: 'Market Hegemony Transition Phase',
      points: [
        'Substantial regulatory fine risk is mostly settled, paving way for balanced strategic re-adjustments.',
        'Broadband traffic growth counterbalances voice revenue plateau vectors.',
        'Strategic emphasis shifts toward preserving network capacity over rapid physical acquisition.'
      ],
      confidence: 'High',
      evidenceSourceIds: ['EV-MTNN-001']
    }
  },
  JAIZBANK: {
    stockId: 'JAIZBANK',
    bullThesis: {
      title: 'Islamic Finance Market Pioneer Leverage',
      points: [
        'Unmatched brand reputation as Nigeria’s largest non-interest financial institution.',
        'Asset quality indicators are exceptionally solid, outperforming sector averages.',
        'Strong capital deployment room in highly profitable Murabaha and Ijara models.'
      ],
      confidence: 'Very High',
      evidenceSourceIds: ['EV-JAIZ-001', 'EV-JAIZ-002']
    },
    bearThesis: {
      title: 'Competitive Islamic Windows & Regulatory Limits',
      points: [
        'Conventional banking rivals establishing highly capitalized non-interest banking windows.',
        'Mandatory cash reserve ratios prevent optimal liquid asset allocation yields.',
        'Slightly slower credit underwriting cycle due to strict dual-audit Shariah checks.'
      ],
      confidence: 'High',
      evidenceSourceIds: ['EV-JAIZ-001']
    },
    neutralThesis: {
      title: 'Prudent Balance Sheet Management',
      points: [
        'Strategic focus on high-grade sovereign Sukuk provides stable cash flow hedges.',
        'Capital adequacy ratios are defended above statutory requirements.',
        'Slight growth of rural financing programs acts as micro-hedges to central metropolitan risk.'
      ],
      confidence: 'Very High',
      evidenceSourceIds: ['EV-JAIZ-002']
    }
  }
};

export const mockExplanations: Record<string, ExplanationObject> = {
  DANGCEM_RECOVERY: {
    id: 'EXP-DANG-REC',
    entityType: 'Recovery Explanation',
    entityId: 'DANGCEM',
    title: 'Dangote Cement Recovery Evidence Analysis',
    summary: 'The available evidence increasingly supports the possibility that a recovery is forming, driven by significant local debt retirements and capacity efficiency upgrades.',
    detailedExplanation: 'This evaluation analyzes the quality of incoming evidence rather than forecasting the future. The retirement of ₦50B in commercial papers effectively reduces interest rate exposure in a high-yield environment. Simultaneously, manufacturing telemetry confirms that kiln capacity utilization upgrades have successfully improved output parameters.',
    supportingEvidence: [
      '₦50 billion commercial paper successfully retired, reducing near-term refinancing pressures.',
      'Average kiln capacity utilization rose by 420 bps following modern maintenance cycles.',
      'Sovereign infrastructural spending budget expanded, boosting domestic bulk cement purchase commitments.'
    ],
    counterEvidence: [
      'Sub-national diesel pricing and logistics surcharges continue to elevate freight costs.',
      'Foreign exchange adjustments slightly increase import expenses for kiln replacement parts.'
    ],
    assumptions: [
      'Assuming state infrastructural deployment schedules persist at 90%+ target rates.',
      'Assuming inter-state security corridors remain clear for transport distribution.'
    ],
    missingInformation: [
      'Pending detailed audit of third-party retail distributor margin contractions.',
      'Detailed sub-segment manufacturing fuel consumption metrics have not been certified.'
    ],
    risks: [
      'Severe weather changes disrupting quarry operations.',
      'Sudden modifications in regional transport fuel excise duties.'
    ],
    confidence: 'High',
    evidenceSources: mockEvidenceSources.DANGCEM || [],
    signalReferences: ['SIG-DANG-TECH-01', 'SIG-DANG-FUND-02', 'SIG-DANG-VAL-03'],
    lastUpdated: Date.now(),
    reviewDate: Date.now() + 15 * 24 * 3600 * 1000,
    version: '1.2.0',
    history: [
      {
        timestamp: Date.now() - 3 * 24 * 3600 * 1000,
        previousState: 'Possible Bottom Formation',
        currentState: 'Early Recovery',
        reasons: ['Successful retirement of ₦50B commercial paper officially filed.', 'Kiln capacity upgrades verified.'],
        triggeredBy: 'Sensory Data Intake'
      },
      {
        timestamp: Date.now() - 10 * 24 * 3600 * 1000,
        previousState: 'Weak Downtrend',
        currentState: 'Possible Bottom Formation',
        reasons: ['Corporate announcement of finished debt refinancing program.', 'Logistics efficiency improvement.'],
        triggeredBy: 'Filing Disclosure'
      }
    ]
  },
  MTNN_RECOVERY: {
    id: 'EXP-MTNN-REC',
    entityType: 'Recovery Explanation',
    entityId: 'MTNN',
    title: 'MTN Nigeria Core Telemetry Recovery Audit',
    summary: 'The available evidence increasingly supports the possibility that a recovery is forming, anchored by growth in active fintech wallet deployment and optimized lease agreement indexation.',
    detailedExplanation: 'The primary recovery signal is supported by the CBN-certified MoMo active user count expansion. This indicates the firm is successfully building a high-margin digital financial services moat, counteracting standard voice plateau risks. Furthermore, renegotiated tower agreements significantly stabilize site operation overheads.',
    supportingEvidence: [
      'MoMo PSB wallets expanded to 5.4 million active users, representing a reliable fee revenue source.',
      'Tower lease indexation capped, moderating operational expenses.',
      'Broadband traffic volumes increased by 18% quarter-over-quarter.'
    ],
    counterEvidence: [
      'NIN-SIM linkage enforcement mandates cap rapid subscriber expansions.',
      'Elevated power grid backup costs increase lease overheads.'
    ],
    assumptions: [
      'Assuming broadband data tariff rates remain stable under regulatory reviews.',
      'Assuming telecom security infrastructure experiences minimal vandal interruptions.'
    ],
    missingInformation: [
      'Unconsolidated sub-segment subscriber churn metrics across rural distributors are currently pending.',
      'Official delivery schedules for new 5G network equipment have not been certified.'
    ],
    risks: [
      'Rapid updates to biometric or compliance policies.',
      'Secondary fuel adjustments escalating telecom backup power logistics.'
    ],
    confidence: 'Very High',
    evidenceSources: mockEvidenceSources.MTNN || [],
    signalReferences: ['SIG-MTNN-FUND-01', 'SIG-MTNN-VAL-01'],
    lastUpdated: Date.now(),
    reviewDate: Date.now() + 15 * 24 * 3600 * 1000,
    version: '2.0.1',
    history: [
      {
        timestamp: Date.now() - 5 * 24 * 3600 * 1000,
        previousState: 'Possible Bottom Formation',
        currentState: 'Early Recovery',
        reasons: ['MoMo PSB Active wallet user count audit report published.', 'Broadband traffic growth acceleration.'],
        triggeredBy: 'Regulatory Audit Release'
      }
    ]
  },
  PORTFOLIO_EXPLANATION: {
    id: 'EXP-PORTFOLIO-GEN',
    entityType: 'Portfolio Explanation',
    entityId: 'PORTFOLIO',
    title: 'Portfolio Health & Allocation Strategy Explanation',
    summary: 'Available evidence supports a High-Integrity, risk-managed Shariah allocation holding a balanced defensive bias.',
    detailedExplanation: 'The current portfolio asset distribution is optimized for cash-flow resilience and Shariah compliance. Heavy allocations in high-grade industrial manufacturing and non-interest banking provide solid shield hedges against high-inflation macro vectors. All positions hold perfect Halal status verified by continuous ACE audit boards.',
    supportingEvidence: [
      'Portfolio remains 100% compliant with AAOIFI non-interest capital structure thresholds.',
      'Weighted average cash flow yields demonstrate a strong 18% annualized compound margin.',
      'Deleveraging strategies across core holdings (DANGCEM, MTNN) significantly mitigate balance sheet risks.'
    ],
    counterEvidence: [
      'High macro currency adjustment exposures across metropolitan-focused businesses.',
      'Temporary cash liquidity drag due to mandatory cash reserve ratios inside banking holdings.'
    ],
    assumptions: [
      'Assuming Islamic capital market guidelines remain unified under standard SEC codes.',
      'Assuming dividend payout ratios from top holdings are preserved.'
    ],
    missingInformation: [
      'Consolidated audit logs of regional sub-dealer inventories for our agro-allied holdings are pending.',
      'Unconsolidated sovereign debt exposure analysis for local bank structures is not fully published.'
    ],
    risks: [
      'Unfavorable updates to local interest rate benchmarks pressing banking liquidity spreads.',
      'Sudden supply-side logistics friction in grain imports.'
    ],
    confidence: 'Very High',
    evidenceSources: [...(mockEvidenceSources.DANGCEM || []), ...(mockEvidenceSources.JAIZBANK || [])],
    signalReferences: ['SIG-DANG-FUND-02', 'SIG-JAIZ-SHARIAH-01'],
    lastUpdated: Date.now(),
    reviewDate: Date.now() + 30 * 24 * 3600 * 1000,
    version: '1.5.0',
    history: [
      {
        timestamp: Date.now() - 7 * 24 * 3600 * 1000,
        previousState: 'Moderate Risk Profile',
        currentState: 'High Integrity Balanced Profile',
        reasons: ['Accumulation of certified Shariah banking assets completed.', 'Industrial manufacturing deleveraging confirmed.'],
        triggeredBy: 'Strategic Re-allocation'
      }
    ]
  }
};
