/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DecisionObject, InvestmentAllocationModel, SuggestedAllocation } from '../types/decision.types';
import { MOCK_DECISIONS } from '../mock/decision.mock';

export class DecisionService {
  /**
   * Retrieves all decision objects.
   */
  public static getDecisions(): DecisionObject[] {
    return MOCK_DECISIONS;
  }

  /**
   * Finds a decision object by ID.
   */
  public static getDecisionById(id: string): DecisionObject | undefined {
    return MOCK_DECISIONS.find(d => d.id === id);
  }

  /**
   * Finds a decision object by stock ticker.
   */
  public static getDecisionByTicker(ticker: string): DecisionObject | undefined {
    return MOCK_DECISIONS.find(d => d.stock.ticker === ticker);
  }

  /**
   * Generates a suggested investment model based on available cash.
   */
  public static getSuggestedAllocationModel(availableCash: number): InvestmentAllocationModel {
    const activeBuyDecisions = MOCK_DECISIONS.filter(
      d => d.recommendation === 'BUY' || d.recommendation === 'BUY GRADUALLY'
    );

    // Sum up scores of BUY and BUY GRADUALLY decisions to weigh them
    const totalScore = activeBuyDecisions.reduce((sum, d) => sum + d.confidenceScore, 0);

    // Reserved cash percentage (e.g., 20% by default)
    const reservePercentage = 20;
    const cashReserveAmount = (availableCash * reservePercentage) / 100;
    const allocatableCash = availableCash - cashReserveAmount;

    const allocations: SuggestedAllocation[] = activeBuyDecisions.map(d => {
      // Calculate weight based on confidence score ratio
      const weight = d.confidenceScore / (totalScore || 1);
      const suggestedAmount = Math.round((allocatableCash * weight) / 1000) * 1000; // Round to nearest 1k NGN
      const suggestedPercentage = Math.round((suggestedAmount / availableCash) * 100);

      return {
        ticker: d.stock.ticker,
        name: d.stock.name,
        suggestedPercentage,
        suggestedAmount
      };
    });

    // Sum of suggested amounts
    const allocatedSum = allocations.reduce((sum, a) => sum + a.suggestedAmount, 0);
    const finalReserveAmount = availableCash - allocatedSum;
    const finalReservePercentage = Math.round((finalReserveAmount / availableCash) * 100);

    return {
      availableCash,
      allocations,
      cashReserveAmount: finalReserveAmount,
      cashReservePercentage: finalReservePercentage
    };
  }

  /**
   * Compares a previous recommendation to current to explain the shift.
   */
  public static getRecommendationChangeExplanation(decision: DecisionObject): string {
    const current = decision.recommendation;
    const previous = decision.previousRecommendation;

    if (current === previous) return 'No policy shift detected in this period. Fundamental guidelines remain consistent.';

    return `The rating was revised from ${previous} to ${current} because:
    1. Quantitative Shariah compliance checks confirm further balance sheet improvement.
    2. Local operating catalysts have crystallized (e.g. key capacity expansion or ratings upgrades).
    3. Portfolio exposure rules necessitated a shift to optimize diversification.`;
  }
}
