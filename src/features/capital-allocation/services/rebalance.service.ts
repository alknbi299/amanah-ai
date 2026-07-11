/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RebalanceProposal, RebalanceItem } from '../types/capital-allocation.types';
import { Holding } from '../../../types/portfolio.types';
import { Stock } from '../../../types/stock.types';

export class RebalanceService {
  /**
   * Generates a concrete rebalancing proposal based on actual holdings and optimal targets.
   */
  public generateRebalanceProposal(
    holdings: Holding[],
    stocks: Stock[],
    targetAllocation: Record<string, number>
  ): RebalanceProposal {
    // Determine current values
    const pricesMap = new Map<string, number>();
    stocks.forEach(s => pricesMap.set(s.ticker, s.currentPrice));

    let totalValue = 0;
    const currentHoldingValues: Record<string, number> = {};

    holdings.forEach(h => {
      const price = pricesMap.get(h.stockTicker) || h.averageCost;
      const val = h.units * price;
      currentHoldingValues[h.stockTicker] = val;
      totalValue += val;
    });

    const items: RebalanceItem[] = [];

    // Combine all tickers in target and current holdings
    const allTickers = Array.from(new Set([
      ...holdings.map(h => h.stockTicker),
      ...Object.keys(targetAllocation)
    ]));

    allTickers.forEach(ticker => {
      const currentVal = currentHoldingValues[ticker] || 0;
      const currentPct = totalValue > 0 ? (currentVal / totalValue) * 100 : 0;
      const targetPct = targetAllocation[ticker] || 0;
      
      const diffPct = targetPct - currentPct;
      const amountChange = totalValue > 0 ? (diffPct * totalValue) / 100 : 0;

      let action: 'BUY' | 'SELL' | 'HOLD' = 'HOLD';
      let notes = 'Position is perfectly balanced within target limits.';

      if (diffPct > 2) {
        action = 'BUY';
        notes = `Position is underweight by ${diffPct.toFixed(1)}%. Allocate ₦${Math.abs(Math.round(amountChange)).toLocaleString()} to close gap.`;
      } else if (diffPct < -2) {
        action = 'SELL';
        notes = `Position is overweight by ${Math.abs(diffPct).toFixed(1)}%. Realize ₦${Math.abs(Math.round(amountChange)).toLocaleString()} in gains.`;
      }

      items.push({
        stockId: ticker,
        currentAllocation: Math.round(currentPct),
        targetAllocation: targetPct,
        recommendedChange: Number(diffPct.toFixed(1)),
        amountChange: Math.round(amountChange),
        action,
        notes
      });
    });

    // Compute diversification estimates
    const currentHoldingsCount = holdings.length;
    const targetHoldingsCount = items.filter(i => i.targetAllocation > 0).length;

    const currentDiversificationScore = Math.min(100, Math.max(30, currentHoldingsCount * 15 + 10));
    const targetDiversificationScore = Math.min(100, Math.max(40, targetHoldingsCount * 15 + 15));

    return {
      currentDiversificationScore,
      targetDiversificationScore,
      currentRiskRating: currentDiversificationScore > 75 ? 'Low' : currentDiversificationScore > 50 ? 'Medium' : 'High',
      targetRiskRating: targetDiversificationScore > 75 ? 'Low' : targetDiversificationScore > 50 ? 'Medium' : 'High',
      items
    };
  }
}

export const rebalanceService = new RebalanceService();
