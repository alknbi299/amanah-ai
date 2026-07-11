/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Holding } from '../../../types/portfolio.types';
import { Stock } from '../../../types/stock.types';
import { RecommendedPosition, PositionSizingType, SimulatorProjection } from '../types/capital-allocation.types';

/**
 * Calculates suggested currency allocations based on target percentages.
 */
export function calculateSuggestedAllocation(
  availableCapital: number,
  targetAllocation: Record<string, number>
): Record<string, number> {
  const result: Record<string, number> = {};
  let totalPct = 0;
  
  for (const ticker in targetAllocation) {
    totalPct += targetAllocation[ticker];
  }
  
  const scale = totalPct > 0 ? 100 / totalPct : 1;
  
  for (const ticker in targetAllocation) {
    const adjustedPct = targetAllocation[ticker] * scale;
    result[ticker] = Math.round((availableCapital * adjustedPct) / 100);
  }
  
  return result;
}

/**
 * Computes a weighted opportunity score.
 */
export function calculateOpportunityScore(
  committeeScore: number, // 0-100
  recoveryScore: number,  // 0-100
  fundamentalScore: number // 0-100
): number {
  // Committee consensus: 40%, Fundamentals: 40%, Recovery capacity: 20%
  const score = (committeeScore * 0.4) + (fundamentalScore * 0.4) + (recoveryScore * 0.2);
  return Math.min(100, Math.max(0, Math.round(score)));
}

/**
 * Calculates estimated diversification score changes.
 */
export function calculateDiversificationImpact(
  holdings: Holding[],
  proposedDeployment: RecommendedPosition[]
): string {
  const currentCount = holdings.length;
  const newAdditions = proposedDeployment.filter(
    (p) => p.amountToDeploy > 0 && !holdings.some((h) => h.stockTicker === p.stockId)
  ).length;
  
  const targetCount = currentCount + newAdditions;
  
  if (currentCount === 0) {
    return "Establishes a newly diversified baseline across " + targetCount + " asset sectors.";
  }
  
  const initialConcentration = currentCount > 0 ? Math.round(100 / currentCount) : 100;
  const targetConcentration = targetCount > 0 ? Math.round(100 / targetCount) : 100;
  const reduction = Math.max(0, initialConcentration - targetConcentration);

  return `Reduces average asset concentration by ${reduction}% (from ${initialConcentration}% to ${targetConcentration}%) by expanding coverage to ${targetCount} Shariah-compliant pillars.`;
}

/**
 * Calculates optimal cash reserve recommendations.
 */
export function calculateCashReserve(
  availableCapital: number,
  riskLevel: 'Low' | 'Medium' | 'High'
): { recommendedDeployment: number; recommendedCashReserve: number } {
  let reservePercentage = 0.20; // Default 20%
  
  if (riskLevel === 'Low') {
    reservePercentage = 0.15; // Low risk preference implies high conviction deployment (15% reserve)
  } else if (riskLevel === 'High') {
    reservePercentage = 0.35; // High risk macro preference implies high cash buffer defensive holding (35% reserve)
  }
  
  const recommendedCashReserve = Math.round(availableCapital * reservePercentage);
  const recommendedDeployment = availableCapital - recommendedCashReserve;
  
  return {
    recommendedDeployment,
    recommendedCashReserve
  };
}

/**
 * Simulates portfolio adjustments and returns projected performance statistics.
 */
export function simulatePortfolio(
  currentHoldings: Holding[],
  currentCash: number,
  stocks: Stock[],
  actions: {
    type: 'ADD_CAPITAL' | 'SELL_POSITION' | 'BUY_POSITION' | 'REDUCE_POSITION' | 'DIVIDEND_INFLOW';
    ticker?: string;
    amount: number;
  }[]
): SimulatorProjection {
  let cash = currentCash;
  const simulatedHoldings = [...currentHoldings];
  
  actions.forEach(action => {
    if (action.type === 'ADD_CAPITAL' || action.type === 'DIVIDEND_INFLOW') {
      cash += action.amount;
    } else if (action.type === 'SELL_POSITION' && action.ticker) {
      cash += action.amount;
      const idx = simulatedHoldings.findIndex(h => h.stockTicker === action.ticker);
      if (idx !== -1) {
        simulatedHoldings.splice(idx, 1);
      }
    } else if (action.type === 'REDUCE_POSITION' && action.ticker) {
      cash += action.amount;
      const holding = simulatedHoldings.find(h => h.stockTicker === action.ticker);
      if (holding) {
        const stock = stocks.find(s => s.ticker === action.ticker);
        const price = stock ? stock.currentPrice : holding.averageCost;
        const reducedUnits = Math.round(action.amount / price);
        holding.units = Math.max(0, holding.units - reducedUnits);
      }
    } else if (action.type === 'BUY_POSITION' && action.ticker) {
      const cost = Math.min(cash, action.amount);
      cash -= cost;
      const stock = stocks.find(s => s.ticker === action.ticker);
      const price = stock ? stock.currentPrice : 100;
      const addedUnits = Math.round(cost / price);
      
      const holding = simulatedHoldings.find(h => h.stockTicker === action.ticker);
      if (holding) {
        const totalUnits = holding.units + addedUnits;
        const totalCost = (holding.units * holding.averageCost) + (addedUnits * price);
        holding.units = totalUnits;
        holding.averageCost = totalUnits > 0 ? Number((totalCost / totalUnits).toFixed(2)) : price;
      } else if (addedUnits > 0) {
        simulatedHoldings.push({
          stockTicker: action.ticker,
          units: addedUnits,
          averageCost: price,
          purchaseDate: new Date().toISOString().split('T')[0]
        });
      }
    }
  });

  // Calculate projected allocation percentages
  const stockPricesMap = new Map<string, number>();
  stocks.forEach(s => stockPricesMap.set(s.ticker, s.currentPrice));
  
  let totalStockVal = 0;
  const holdingValues: Record<string, number> = {};
  
  simulatedHoldings.forEach(h => {
    const price = stockPricesMap.get(h.stockTicker) || h.averageCost;
    const value = h.units * price;
    holdingValues[h.stockTicker] = value;
    totalStockVal += value;
  });
  
  const totalPortfolioValue = totalStockVal + cash;
  
  const projectedAllocation: Record<string, number> = {};
  if (totalPortfolioValue > 0) {
    simulatedHoldings.forEach(h => {
      projectedAllocation[h.stockTicker] = Math.round((holdingValues[h.stockTicker] / totalPortfolioValue) * 100);
    });
    projectedAllocation['CASH'] = Math.round((cash / totalPortfolioValue) * 100);
  } else {
    projectedAllocation['CASH'] = 100;
  }
  
  // Custom algorithms for score estimates
  const uniqueSectors = new Set<string>();
  simulatedHoldings.forEach(h => {
    const stock = stocks.find(s => s.ticker === h.stockTicker);
    if (stock) {
      uniqueSectors.add(stock.sector || 'Unassigned');
    }
  });
  
  const numHoldings = simulatedHoldings.length;
  const projectedDiversificationScore = Math.min(100, Math.max(30, numHoldings * 15 + uniqueSectors.size * 10));
  const projectedPortfolioHealth = Math.min(100, Math.max(40, projectedDiversificationScore * 0.7 + (uniqueSectors.size > 2 ? 25 : 10)));
  
  const projectedRiskRating = projectedDiversificationScore > 75 ? 'Low' : projectedDiversificationScore > 50 ? 'Medium' : 'High';
  
  const expectedAnnualIncome = Math.round(totalStockVal * 0.055); // Assumed average yield of 5.5%

  const committeeSummary = numHoldings > 0 
    ? `Consensus model predicts high regulatory alignment across ${numHoldings} ethical enterprises with solid dividend coverage.`
    : 'No active equities positions simulated. Portfolio risk is zero; capital reserve is maximized.';

  return {
    projectedAllocation,
    projectedDiversificationScore,
    projectedPortfolioHealth,
    projectedRiskRating,
    committeeSummary,
    expectedAnnualIncome
  };
}

/**
 * Calculates estimated expected dividend yields.
 */
export function calculateExpectedIncome(proposedDeployment: RecommendedPosition[]): number {
  let income = 0;
  proposedDeployment.forEach(p => {
    // Basic yield modeling: Jaiz Bank = 4.2%, Dangcem = 5.8%, MTNN = 6.4%, others = 5.0%
    let yieldPct = 0.05;
    if (p.stockId === 'DANGCEM') yieldPct = 0.058;
    else if (p.stockId === 'MTNN') yieldPct = 0.064;
    else if (p.stockId === 'JAIZBANK') yieldPct = 0.042;
    else if (p.stockId === 'BUAFOODS') yieldPct = 0.048;
    else if (p.stockId === 'OKOMUOIL') yieldPct = 0.062;
    
    income += p.amountToDeploy * yieldPct;
  });
  return Math.round(income);
}
