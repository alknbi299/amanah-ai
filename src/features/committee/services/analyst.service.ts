/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnalystEvaluation, AnalystRecommendation, CommitteeConfidenceLevel } from '../types/committee.types';
import { MOCK_ANALYSTS_DANGCEM, MOCK_ANALYSTS_MTNN, MOCK_ANALYSTS_NESTLE, DEFAULT_ANALYST_TEMPLATES } from '../mock/committee.mock';

export class AnalystService {
  /**
   * Returns the evaluations of all 10 specialists for a specific stock
   */
  getAnalystsForStock(stockId: string): AnalystEvaluation[] {
    const formattedId = stockId.toUpperCase();
    
    if (formattedId === 'DANGCEM') {
      return MOCK_ANALYSTS_DANGCEM;
    }
    
    if (formattedId === 'MTNN') {
      // Pad to 10 analysts if MTNN mock is incomplete
      return this.padAnalystEvaluations(MOCK_ANALYSTS_MTNN, 'MTNN');
    }
    
    if (formattedId === 'NESTLE') {
      return this.padAnalystEvaluations(MOCK_ANALYSTS_NESTLE, 'NESTLE');
    }
    
    // Dynamically generate fully realistic evaluation states for any other ticker (e.g. GTCO, PRESCO)
    return this.generateProceduralEvaluations(formattedId);
  }

  /**
   * Helper to ensure a partial mock list is padded to include all 10 standard specialists
   */
  private padAnalystEvaluations(existing: AnalystEvaluation[], stockId: string): AnalystEvaluation[] {
    const completeList: AnalystEvaluation[] = [...existing];
    
    DEFAULT_ANALYST_TEMPLATES.forEach(tmpl => {
      const alreadyHas = completeList.some(a => a.id === tmpl.id);
      if (!alreadyHas) {
        completeList.push(this.createFallbackAnalyst(tmpl.id, tmpl.name, stockId));
      }
    });

    return completeList.sort((a, b) => {
      const idxA = DEFAULT_ANALYST_TEMPLATES.findIndex(t => t.id === a.id);
      const idxB = DEFAULT_ANALYST_TEMPLATES.findIndex(t => t.id === b.id);
      return idxA - idxB;
    });
  }

  private createFallbackAnalyst(id: string, name: string, stockId: string): AnalystEvaluation {
    const timestamp = Date.now() - 3600000 * 5;
    
    const defaults: Record<string, Partial<AnalystEvaluation>> = {
      'technical-analyst': {
        recommendation: 'Hold',
        confidence: 'Medium',
        confidenceScore: 65,
        evaluationSummary: `Technical profile for ${stockId} indicates lateral consolidation. The 200-day moving average is offering horizontal support near current pricing layers.`,
        supportingEvidence: ['Strong support established near current price levels.', 'RSI is sitting near a neutral 50 level.'],
        counterEvidence: ['Average weekly trading volume has decreased by 10%.'],
        risks: ['Breakdown of key support if market indices drop.'],
        relatedSignals: ['SIG-002']
      },
      'valuation-analyst': {
        recommendation: 'Buy Gradually',
        confidence: 'High',
        confidenceScore: 75,
        evaluationSummary: `${stockId} valuation multiples are within historical averages. Comparative dividend yields are attractive relative to sovereign yield rates.`,
        supportingEvidence: ['Underlying P/E is 10% below peer group average.', 'Healthy dividend payout history indicates defensive coverage.'],
        counterEvidence: ['Discount rate remains elevated due to systemic central bank interest hikes.'],
        risks: ['General multiples compression across local exchanges.'],
        relatedSignals: []
      },
      'recovery-analyst': {
        recommendation: 'Hold',
        confidence: 'Medium',
        confidenceScore: 55,
        evaluationSummary: `Recovery parameters for ${stockId} are currently neutral, with no major balance-sheet resolution triggers or litigation write-downs pending audit.`,
        supportingEvidence: ['Operational cash flows are adequate to service current short-term liabilities.'],
        counterEvidence: ['Asset turnover metrics show mild cyclical deceleration.'],
        risks: ['Minor logistical bottlenecks in distribution paths.'],
        relatedSignals: []
      },
      'risk-analyst': {
        recommendation: 'Hold',
        confidence: 'High',
        confidenceScore: 78,
        evaluationSummary: `Standard portfolio risk audit indicates beta is stable at 0.85. Sector exposure is well within normal parameters.`,
        supportingEvidence: ['Defensive asset profile stabilizes core portfolio fluctuations.'],
        counterEvidence: ['Exchange rate depreciation raises transaction currency risk.'],
        risks: ['Regulatory adjustments or tariff changes in core markets.'],
        relatedSignals: []
      },
      'news-analyst': {
        recommendation: 'Hold',
        confidence: 'Medium',
        confidenceScore: 60,
        evaluationSummary: `News volume and sentiment scores for ${stockId} are neutral. Broad market mentions focus on steady recurring operations.`,
        supportingEvidence: ['Positive press releases on corporate governance and social initiatives.'],
        counterEvidence: ['Low overall news coverage compared to high-volatility financial sectors.'],
        risks: ['Under-reported events in auxiliary operational centers.'],
        relatedSignals: []
      },
      'macro-economist': {
        recommendation: 'Wait',
        confidence: 'High',
        confidenceScore: 70,
        evaluationSummary: `Macro headwinds (elevated interest rates and cost of transport fuel) suggest a watchful approach for ${stockId}.`,
        supportingEvidence: ['Solid market share protects underlying operational volume.'],
        counterEvidence: ['Rising consumer price indices suppress general volume demand.'],
        risks: ['Unscheduled fuel price adjustments in local networks.'],
        relatedSignals: []
      },
      'behavioural-coach': {
        recommendation: 'Hold',
        confidence: 'High',
        confidenceScore: 80,
        evaluationSummary: `Encourages the investment committee to maintain a highly disciplined, long-term approach to ${stockId} rather than acting on short-term news flow.`,
        supportingEvidence: ['Averts impulse trading by demanding clear fundamental confirmation.'],
        counterEvidence: ['Prolonged inactivity can lead to opportunity costs if competitors move faster.'],
        risks: ['Timing delays while awaiting multiple consensus validations.'],
        relatedSignals: []
      }
    };

    const specific = defaults[id] || {
      recommendation: 'Hold',
      confidence: 'Medium',
      confidenceScore: 60,
      evaluationSummary: `Evaluations for ${stockId} are stable and integrated into committee records.`,
      supportingEvidence: ['Underlying operations are functioning in line with targets.'],
      counterEvidence: ['Broad market conditions present ongoing hurdles.'],
      risks: ['Systemic market fluctuations.'],
      relatedSignals: []
    };

    return {
      id,
      name,
      responsibility: this.getResponsibilityForId(id),
      description: `Specialist analyst monitoring ${id.split('-').join(' ')} parameters.`,
      evaluationSummary: specific.evaluationSummary!,
      recommendation: specific.recommendation!,
      confidence: specific.confidence!,
      confidenceScore: specific.confidenceScore!,
      supportingEvidence: specific.supportingEvidence!,
      counterEvidence: specific.counterEvidence!,
      risks: specific.risks!,
      relatedSignals: specific.relatedSignals || [],
      relatedRecovery: [],
      relatedKnowledge: [],
      lastUpdated: timestamp
    };
  }

  private generateProceduralEvaluations(stockId: string): AnalystEvaluation[] {
    // Generate evaluations for an arbitrary stock (e.g., GTCO) with a realistic positive bias
    const isFinancial = ['GTCO', 'ACCESSCORP', 'ZENITHBANK'].includes(stockId);
    const recommendationBase: AnalystRecommendation = isFinancial ? 'Buy' : 'Buy Gradually';

    return DEFAULT_ANALYST_TEMPLATES.map(tmpl => {
      let rec: AnalystRecommendation = recommendationBase;
      let score = 75;
      let summary = `Analytical review of ${stockId} indicates positive alignment with our fund criteria.`;
      
      if (tmpl.id === 'shariah-analyst') {
        rec = 'Strong Buy';
        score = 95;
        summary = `${stockId} shows an exceptional Shariah compliance structure. Debt ratios are at 12.5%, well within the 33% maximum limit. Purification requirements are less than 0.5%.`;
      } else if (tmpl.id === 'technical-analyst') {
        rec = 'Buy';
        score = 80;
        summary = `Momentum indicators for ${stockId} are positive. The stock is making higher-highs and exhibits clean volume breakouts on daily intervals.`;
      } else if (tmpl.id === 'risk-analyst') {
        rec = 'Hold';
        score = 70;
        summary = `Risk parameters are stable with low asset volatility. Liquidity buffers are more than adequate for fund transactions.`;
      } else if (tmpl.id === 'fundamental-analyst') {
        rec = isFinancial ? 'Strong Buy' : 'Buy';
        score = 88;
        summary = `${stockId} has shown strong earnings resilience, with Return on Assets (ROA) of 3.2% and robust net-interest margins.`;
      }

      return {
        id: tmpl.id,
        name: tmpl.name,
        responsibility: this.getResponsibilityForId(tmpl.id),
        description: `Bespoke analysis of ${tmpl.name.toLowerCase()} trends for ${stockId}.`,
        evaluationSummary: summary,
        recommendation: rec,
        confidence: score >= 85 ? 'Very High' : score >= 70 ? 'High' : 'Medium',
        confidenceScore: score,
        supportingEvidence: [
          `Strong historical asset performance of ${stockId} relative to peer group.`,
          `Ethical and operational transparency verified by compliance teams.`
        ],
        counterEvidence: [
          'High local inflation impacts operating cost base.'
        ],
        risks: [
          'Unforeseen adjustments in industry-wide regulations.'
        ],
        relatedSignals: [],
        relatedRecovery: [],
        relatedKnowledge: [],
        lastUpdated: Date.now() - 3600000 * 3
      };
    });
  }

  private getResponsibilityForId(id: string): string {
    switch (id) {
      case 'portfolio-manager': return 'Capital Allocation & Target Exposure Routing';
      case 'fundamental-analyst': return 'Balance Sheet, Earnings Quality & Cash Flow';
      case 'technical-analyst': return 'Price Action, Momentum, Volume & Trends';
      case 'valuation-analyst': return 'Intrinsic Worth, PE, PB & DCF Models';
      case 'recovery-analyst': return 'Friction Resolution & Balance-Sheet Restructuring';
      case 'risk-analyst': return 'Sovereign, Sectoral & Systemic Drawdown Buffers';
      case 'news-analyst': return 'Regulatory Posture & Sentiment Extraction';
      case 'shariah-analyst': return 'Ethical and Shariah-Compliance Auditing';
      case 'macro-economist': return 'Inflation, Commodity Sourcing & Sovereign Shifts';
      case 'behavioural-coach': return 'Trading Psychology & Fiduciary Discipline';
      default: return 'Specialist Evaluation';
    }
  }
}

export const analystService = new AnalystService();
