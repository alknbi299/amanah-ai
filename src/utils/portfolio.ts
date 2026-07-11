/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Holding, PortfolioStats } from '../types/portfolio.types';
import { Stock } from '../types/stock.types';
import { 
  calculatePortfolioValue, 
  calculateProfit, 
  calculateReturn, 
  calculateDiversification, 
  calculateHealthScore 
} from './portfolioCalculations';
import { calculateWeightedScore } from './calculation';

export function compilePortfolioStats(holdings: Holding[], stocks: Stock[], cashPosition = 250000): PortfolioStats {
  const totalValue = calculatePortfolioValue(holdings, stocks);
  
  let totalCost = 0;
  let todayGainLoss = 0;
  let compliantValue = 0;

  const recoveryHoldings: { score: number; value: number }[] = [];
  const confidenceHoldings: { score: number; value: number }[] = [];

  holdings.forEach((holding) => {
    const stock = stocks.find((s) => s.ticker === holding.stockTicker);
    if (stock) {
      const cost = holding.units * holding.averageCost;
      const val = holding.units * stock.currentPrice;
      
      totalCost += cost;
      
      // Calculate today's gain/loss from change per share
      todayGainLoss += holding.units * stock.change;

      if (stock.recoveryScore !== undefined) {
        recoveryHoldings.push({ score: stock.recoveryScore, value: val });
      }
      if (stock.confidenceScore !== undefined) {
        confidenceHoldings.push({ score: stock.confidenceScore, value: val });
      }
      if (stock.halalStatus === 'Halal') {
        compliantValue += val;
      }
    }
  });

  const unrealisedGainLoss = calculateProfit(totalValue, totalCost);
  const unrealisedGainLossPercent = calculateReturn(totalValue, totalCost);

  // Today's percentage change compared to previous close value
  const prevValue = totalValue - todayGainLoss;
  const todayGainLossPercent = prevValue > 0 ? Number(((todayGainLoss / prevValue) * 100).toFixed(2)) : 0;

  // Let totalProfitLoss include unrealised gain loss for simplicity
  const totalProfitLoss = unrealisedGainLoss;
  const totalProfitLossPercent = unrealisedGainLossPercent;

  const halalCompliancePercent = totalValue > 0 ? (compliantValue / totalValue) * 100 : 100;

  const weightedRecoveryScore = calculateWeightedScore(recoveryHoldings);
  const weightedConfidenceScore = calculateWeightedScore(confidenceHoldings);

  const diversificationScore = calculateDiversification(holdings, stocks);
  const healthMetrics = calculateHealthScore(holdings, stocks, cashPosition);

  return {
    totalValue,
    totalCost,
    totalProfitLoss,
    totalProfitLossPercent,
    todayGainLoss,
    todayGainLossPercent,
    unrealisedGainLoss,
    unrealisedGainLossPercent,
    cashPosition,
    numberOfHoldings: holdings.length,
    diversificationScore,
    portfolioHealthScore: healthMetrics.overallHealthScore,
    halalCompliancePercent,
    weightedRecoveryScore,
    weightedConfidenceScore,
  };
}
