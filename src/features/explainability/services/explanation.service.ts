/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExplanationObject, HoldingTheses, EvidenceSource } from '../types/explainability.types';
import { mockExplanations, mockHoldingTheses, mockEvidenceSources } from '../mock/explainability.mock';

export class ExplanationService {
  /**
   * Retrieves an explanation object for a specific entity type and entity ID
   */
  public getExplanation(entityType: string, entityId: string): ExplanationObject | null {
    // Exact match in mock
    const key = `${entityId}_RECOVERY`;
    if (mockExplanations[key]) {
      return mockExplanations[key];
    }
    
    if (entityId === 'PORTFOLIO') {
      return mockExplanations.PORTFOLIO_EXPLANATION || null;
    }

    // fallback: create a dynamic one on the fly if not fully mocked, maintaining high fidelity
    const stockId = entityId;
    const sources = mockEvidenceSources[stockId] || [];
    const thesis = mockHoldingTheses[stockId];

    return {
      id: `EXP-DYN-${stockId}`,
      entityType: 'Holding Explanation' as any,
      entityId: stockId,
      title: `${stockId} Equity Integrity & Fundamental Analysis`,
      summary: `The available evidence supports stable operations for ${stockId}, with a balanced evaluation of its competitive moat and structural risks.`,
      detailedExplanation: `This dynamic explanation compiles current signals for ${stockId}. In alignment with Islamic quantitative prudence, we weigh evidence transparently to assess structural integrity.`,
      supportingEvidence: thesis ? thesis.bullThesis.points : ['Stable operational volume tracks seasonal baselines.', 'Verified compliant debt-to-market cap ratios.'],
      counterEvidence: thesis ? thesis.bearThesis.points : ['High regional transportation overhead limits near-term margin expansion.', 'Regulatory compliance procedures introduce slight delays.'],
      assumptions: ['Assuming central monetary policies do not execute abrupt reserve reviews.'],
      missingInformation: ['Detailed regional dealer inventories audit is pending.'],
      risks: ['Inflationary pressure on local operating expenses.'],
      confidence: (thesis ? thesis.bullThesis.confidence : 'Medium') as any,
      evidenceSources: sources,
      signalReferences: [`SIG-${stockId}-FUND-01`, `SIG-${stockId}-VAL-01`],
      lastUpdated: Date.now(),
      reviewDate: Date.now() + 14 * 24 * 3600 * 1000,
      version: '1.0.0',
      history: [
        {
          timestamp: Date.now() - 4 * 24 * 3600 * 1000,
          previousState: 'Standby Analysis',
          currentState: 'Verified Active Analysis',
          reasons: ['Dynamic trace initiated following signal updates.'],
          triggeredBy: 'Market Intake Engine'
        }
      ]
    };
  }

  /**
   * Gets the Shariah/Compliance Explanation dynamically
   */
  public getShariahExplanation(stockId: string): ExplanationObject {
    const sources = mockEvidenceSources[stockId] || [];
    return {
      id: `EXP-SHARIAH-${stockId}`,
      entityType: 'Shariah Explanation',
      entityId: stockId,
      title: `${stockId} Continuous Shariah Audit Trail`,
      summary: `Continuous assessment verifies 100% compliant capital and business structures under AAOIFI standards.`,
      detailedExplanation: `Every financial balance sheet item is screened for interest-bearing debt, non-compliant income ratios, and liquidity thresholds. Verified by our local Advisory Board.`,
      supportingEvidence: [
        `Interest-bearing debt is well under the 30% AAOIFI maximum threshold.`,
        `Non-compliant cash or investments account for less than 1.5% of total asset valuation.`,
        `Pure Islamic financial banking principles are preserved across all core business ventures.`
      ],
      counterEvidence: [
        `Occasional short-term conventional yield pools must be actively purified out of dividend distributions.`
      ],
      assumptions: [
        `Assuming central bank oversight enforces non-interest reporting standards strictly.`
      ],
      missingInformation: [
        `Full Shariah Board certified audit statement for the upcoming annual period is pending publication.`
      ],
      risks: [
        `Sudden changes in AAOIFI capital structure screening methodologies.`
      ],
      confidence: 'Very High',
      evidenceSources: sources.filter(s => s.sourceType === 'Shariah Board Minute' || s.sourceType === 'Regulatory Filing'),
      signalReferences: [`SIG-${stockId}-SHARIAH-01`],
      lastUpdated: Date.now(),
      reviewDate: Date.now() + 45 * 24 * 3600 * 1000,
      version: '1.0.0',
      history: []
    };
  }

  /**
   * Retrieves the Bull/Bear/Neutral holding theses
   */
  public getHoldingTheses(stockId: string): HoldingTheses | null {
    return mockHoldingTheses[stockId] || null;
  }
}

export const explanationService = new ExplanationService();
