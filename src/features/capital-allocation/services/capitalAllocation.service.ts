/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CapitalAllocationObject, RecommendedPosition } from '../types/capital-allocation.types';
import { INITIAL_CAPITAL_ALLOCATION, MOCK_OPPORTUNITIES } from '../mock/capital-allocation.mock';
import { calculateSuggestedAllocation, calculateDiversificationImpact, calculateExpectedIncome } from '../utils/capital-allocation.utils';
import { Holding } from '../../../types/portfolio.types';
import { Stock } from '../../../types/stock.types';

export class CapitalAllocationService {
  /**
   * Resolves baseline capital allocation settings.
   */
  public getCapitalAllocation(
    holdings: Holding[],
    stocks: Stock[],
    availableCapital: number,
    riskProfile: 'Low' | 'Medium' | 'High' = 'Medium'
  ): CapitalAllocationObject {
    const base = INITIAL_CAPITAL_ALLOCATION;
    
    // Dynamic updates based on availableCapital
    const reserveRatio = riskProfile === 'Low' ? 0.15 : riskProfile === 'High' ? 0.35 : 0.20;
    const recommendedCashReserve = Math.round(availableCapital * reserveRatio);
    const recommendedDeployment = availableCapital - recommendedCashReserve;

    // Generate recommended positions based on targets
    const allocatedAmounts = calculateSuggestedAllocation(recommendedDeployment, base.targetAllocation);
    
    const recommendedPositions: RecommendedPosition[] = base.recommendedPositions.map(pos => {
      const amount = allocatedAmounts[pos.stockId] || 0;
      const stock = stocks.find(s => s.ticker === pos.stockId);
      const price = stock ? stock.currentPrice : pos.priceAtRecommendation;
      const units = price > 0 ? Math.floor(amount / price) : 0;
      
      return {
        ...pos,
        amountToDeploy: amount,
        priceAtRecommendation: price,
        targetUnits: units
      };
    });

    const divImpact = calculateDiversificationImpact(holdings, recommendedPositions);
    const expectedIncome = calculateExpectedIncome(recommendedPositions);

    return {
      ...base,
      availableCapital,
      recommendedDeployment,
      recommendedCashReserve,
      recommendedPositions,
      diversificationImpact: divImpact,
      expectedIncome,
      lastUpdated: Date.now()
    };
  }
}

export const capitalAllocationService = new CapitalAllocationService();
