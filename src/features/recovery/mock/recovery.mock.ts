/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RecoveryObject } from '../types/recovery.types';

export const mockRecoveryData: Record<string, Partial<RecoveryObject>> = {
  DANGCEM: {
    stockId: 'DANGCEM',
    evidenceSummary: 'The available evidence increasingly supports the possibility that a recovery is forming, driven by significant local currency debt deleveraging, structural margins defense, and solid infrastructure demand.',
    supportingEvidence: [
      'Successful retirement of ₦50B in short-term commercial papers reduces immediate refinancing risk.',
      'Average capacity utilization across Nigerian cement plants rose by 420 bps following kiln upgrades.',
      'Price realization per metric ton remains resilient, outpacing localized inflation indicators.'
    ],
    counterEvidence: [
      'Sub-national fuel pricing continues to press inter-state logistics costs higher.',
      'Slight depreciation of the Naira pressures FX-denominated spare parts procurement.'
    ],
    missingInformation: [
      'Granular provincial volume distribution for the current fiscal quarter has not been fully published.',
      'Audit log of regional gas supplier pipeline pressure fluctuations is currently pending.'
    ],
    riskSummary: 'Macro policy risks and currency volatility represent secondary friction vectors that could disrupt short-term margin trajectories.',
    futureAINotes: 'During downstream Sprint 8 implementation, the macro specialist and quantitative scholars should review DANGCEM capacity metrics relative to sub-national infrastructure budget allocations.',
  },
  MTNN: {
    stockId: 'MTNN',
    evidenceSummary: 'The available evidence increasingly supports the possibility that a recovery is forming, anchored by accelerating mobile money wallet active users, capital expenditure optimization, and active towers lease renegotiations.',
    supportingEvidence: [
      'Active MoMo PSB wallets expanded to 5.4M, indicating secondary revenue diversification success.',
      'Tower lease contracts indexation caps renegotiated down with local infrastructure suppliers.',
      'Broadband traffic volumes increased by 18% quarter-over-quarter.'
    ],
    counterEvidence: [
      'Regulatory compliance requirements regarding National Identity Number linkages remain active, capping subscriber growth metrics.',
      'Unfavorable power cost indexing at tower sites keeps operational expense ratios elevated.'
    ],
    missingInformation: [
      'Detailed sub-segment subscriber churn matrices across rural distribution networks are currently unavailable.',
      'Vendor-specific capital equipment delivery schedules have not been audited.'
    ],
    riskSummary: 'High capital expenditure burden and regulatory adjustments could delay full net-margin restoration.',
    futureAINotes: 'Investment committee personas should pay close attention to subscriber acquisition cost trends under the updated biometric policy.',
  },
  BUAFOODS: {
    stockId: 'BUAFOODS',
    evidenceSummary: 'The available evidence increasingly supports the possibility that a recovery is forming, supported by capacity expansion in flour and pasta milling plants, resilient consumer demand, and local raw agricultural sourcing defense.',
    supportingEvidence: [
      'Commissioning of the new 400,000 MT flour mill mitigates supply constraints in coastal hubs.',
      'Strong retail channel traction protects product pricing power under persistent inflationary baselines.',
      'Raw material backup inventory levels have successfully expanded to 90 days of manufacturing buffer.'
    ],
    counterEvidence: [
      'Port congestion issues occasionally slow raw wheat imports, inducing small storage premium fees.',
      'Sub-national agricultural haulage is vulnerable to dry season transport frictions.'
    ],
    missingInformation: [
      'Unconsolidated distribution network audit logs for Northern trade pathways have not been completed.',
      'Quarterly factory-level energy efficiency metrics have not been certified.'
    ],
    riskSummary: 'Sourcing logistics bottleneck and commodity price spikes in global grain markets present continuing operational risk.',
    futureAINotes: 'Quantitative scholars should monitor Bua Foods capacity utilization curves to verify if factory throughput meets structural expansion forecasts.',
  },
  JAIZBANK: {
    stockId: 'JAIZBANK',
    evidenceSummary: 'The available evidence increasingly supports the possibility that a recovery is forming, driven by expanding non-interest asset financing yields, strong retail deposit mobilization, and rigorous Shariah compliance.',
    supportingEvidence: [
      'Retail Shariah deposits grew by 22% over the last fiscal cycle, reducing reliance on wholesale funding.',
      'Asset quality indicators remained within safe bounds, with the non-performing finance ratio dropping to 3.8%.',
      'Murabaha and Ijara financing portfolios reported strong yield spreads.'
    ],
    counterEvidence: [
      'Increased regulatory reserve requirements cap liquid asset deployment room.',
      'Competitive pressure from Islamic windows of conventional commercial banks has intensified.'
    ],
    missingInformation: [
      'Detailed credit risk scorecards for agricultural smallholder finances have not been released.',
      'Geographical distribution of digital app micro-lending is currently unmapped.'
    ],
    riskSummary: 'Regulatory updates on liquidity ratio computation could alter asset distribution timelines.',
    futureAINotes: 'Shariah scholars on the Sprint 8 Investment Committee will need to review sub-allocations to ensure rigorous non-interest compliance is defended during balance sheet scaling.',
  },
  NASCON: {
    stockId: 'NASCON',
    evidenceSummary: 'The available evidence increasingly supports the possibility that a recovery is forming, marked by improved raw salt transport efficiency, price index adjustments, and FMCG retail branding upgrades.',
    supportingEvidence: [
      'New localized distribution depots reduce average transport lead times by 3.2 days.',
      'Industrial grade salt pricing rose by 12% in line with regional wholesale price indexing.',
      'Packaging line automation has lowered localized labor expenses.'
    ],
    counterEvidence: [
      'Naira currency adjustments increase procurement costs for imported premium refining chemicals.',
      'Inland distribution suffers minor seasonal transport bottlenecks.'
    ],
    missingInformation: [
      'Audit log of regional gas fuel generator downtime at major processing plants is not available.',
      'Final third-party customer satisfaction surveys across retail channels are pending.'
    ],
    riskSummary: 'Logistics constraints and fuel price inflation could restrict regional margin expansion.',
    futureAINotes: 'Investment committee macro specialists should monitor transport pricing benchmarks to confirm if localized supply chain cost savings persist.',
  },
  OKOMUOIL: {
    stockId: 'OKOMUOIL',
    evidenceSummary: 'The available evidence increasingly supports the possibility that a recovery is forming, supported by recovering international crude palm oil (CPO) prices, expansion of mature plantation acreage, and local raw supply defense.',
    supportingEvidence: [
      'International CPO price index rebounded by 7.4%, improving gross export realizations.',
      'Harvest yields per hectare increased following mature plantation area expansions.',
      'Renewable energy biomass boilers now supply 62% of refinery power requirements, reducing diesel consumption.'
    ],
    counterEvidence: [
      'Local transport corridors remain vulnerable to sub-optimal infrastructure quality.',
      'Labor costs at oil palm plantations have increased following updated regional agricultural award provisions.'
    ],
    missingInformation: [
      'Audit log of wild weather index metrics for Palm estate regions has not been completed.',
      'Detailed import tariff projection studies for neighboring markets are pending.'
    ],
    riskSummary: 'International commodity cycles and localized crop yield variance could impact future revenue trajectories.',
    futureAINotes: 'Personas should cross-reference international CPO indices against local price realizations during strategic allocation assessments.',
  }
};
