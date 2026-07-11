/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Holding, PortfolioTransaction, PortfolioHealthMetrics } from '../types/portfolio.types';
import { Stock } from '../types/stock.types';

/**
 * Calculates the running average cost of a stock given its transaction history.
 * Handles buy, sell, bonus issues, rights issues, and stock splits.
 */
export function calculateAverageCost(transactions: PortfolioTransaction[], ticker: string): number {
  const stockTransactions = transactions.filter((t) => t.stockTicker === ticker);
  if (stockTransactions.length === 0) return 0;

  // Sort by date ascending to ensure proper chronological calculation
  const sorted = [...stockTransactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  let totalUnits = 0;
  let totalCostBasis = 0;

  for (const t of sorted) {
    switch (t.type) {
      case 'BUY':
      case 'RIGHTS_ISSUE': {
        const costWithFees = (t.price * t.quantity) + t.fees;
        totalUnits += t.quantity;
        totalCostBasis += costWithFees;
        break;
      }
      case 'SELL': {
        if (totalUnits > 0) {
          const avgCostBefore = totalCostBasis / totalUnits;
          totalUnits = Math.max(0, totalUnits - t.quantity);
          totalCostBasis = totalUnits * avgCostBefore;
        }
        break;
      }
      case 'BONUS_ISSUE':
      case 'STOCK_SPLIT': {
        // Increases units but does not change cost basis, which reduces average cost.
        totalUnits += t.quantity;
        break;
      }
      case 'DIVIDEND':
      default:
        // Dividends are cash inflows, does not affect average cost basis of stock itself
        break;
    }
  }

  return totalUnits > 0 ? Number((totalCostBasis / totalUnits).toFixed(2)) : 0;
}

/**
 * Calculates the allocation percentage of a holding relative to the total portfolio value.
 */
export function calculateAllocation(holdingValue: number, totalPortfolioValue: number): number {
  return totalPortfolioValue > 0 ? Number(((holdingValue / totalPortfolioValue) * 100).toFixed(2)) : 0;
}

/**
 * Calculates the total market value of all holdings.
 */
export function calculatePortfolioValue(holdings: Holding[], stocks: Stock[]): number {
  return holdings.reduce((sum, h) => {
    const stock = stocks.find((s) => s.ticker === h.stockTicker);
    return sum + (h.units * (stock?.currentPrice ?? h.averageCost));
  }, 0);
}

/**
 * Calculates the sector weight percentage for a specific sector.
 */
export function calculateSectorWeight(holdings: Holding[], stocks: Stock[], sector: string): number {
  const totalValue = calculatePortfolioValue(holdings, stocks);
  if (totalValue === 0) return 0;

  const sectorValue = holdings.reduce((sum, h) => {
    const stock = stocks.find((s) => s.ticker === h.stockTicker);
    if (stock && stock.sector === sector) {
      return sum + (h.units * stock.currentPrice);
    }
    return sum;
  }, 0);

  return Number(((sectorValue / totalValue) * 100).toFixed(2));
}

/**
 * Calculates the diversification score out of 100 using the Herfindahl-Hirschman Index (HHI)
 * on sector concentrations.
 * Lower concentration yields a higher diversification score.
 */
export function calculateDiversification(holdings: Holding[], stocks: Stock[]): number {
  if (holdings.length === 0) return 0;

  const totalValue = calculatePortfolioValue(holdings, stocks);
  if (totalValue === 0) return 0;

  // Group by sector
  const sectorValues: Record<string, number> = {};
  holdings.forEach((h) => {
    const stock = stocks.find((s) => s.ticker === h.stockTicker);
    const sector = stock?.sector ?? 'Other';
    const value = h.units * (stock?.currentPrice ?? h.averageCost);
    sectorValues[sector] = (sectorValues[sector] || 0) + value;
  });

  // HHI sum of squares of weights (weights from 0 to 100)
  let hhi = 0;
  Object.values(sectorValues).forEach((val) => {
    const weight = (val / totalValue) * 100;
    hhi += weight * weight;
  });

  // HHI ranges from 10000 (least diversified, single sector) to (10000 / N) (perfectly diversified)
  // Let's scale: HHI <= 1500 is excellent (100 points), HHI >= 7000 is poor.
  let score = 100;
  if (hhi > 1500) {
    score = Math.max(0, Math.min(100, Math.round(100 - ((hhi - 1500) / (8500 - 1500)) * 80)));
  }

  return score;
}

/**
 * Calculates net profit/loss.
 */
export function calculateProfit(currentValue: number, costBasis: number): number {
  return Number((currentValue - costBasis).toFixed(2));
}

/**
 * Calculates percentage return.
 */
export function calculateReturn(currentValue: number, costBasis: number): number {
  return costBasis > 0 ? Number((((currentValue - costBasis) / costBasis) * 100).toFixed(2)) : 0;
}

/**
 * Identifies the largest holding by value and its percentage allocation.
 */
export function calculateLargestHolding(holdings: Holding[], stocks: Stock[]): { ticker: string; percent: number } {
  if (holdings.length === 0) return { ticker: 'None', percent: 0 };

  const totalValue = calculatePortfolioValue(holdings, stocks);
  if (totalValue === 0) return { ticker: 'None', percent: 0 };

  let maxVal = 0;
  let maxTicker = '';

  holdings.forEach((h) => {
    const stock = stocks.find((s) => s.ticker === h.stockTicker);
    const value = h.units * (stock?.currentPrice ?? h.averageCost);
    if (value > maxVal) {
      maxVal = value;
      maxTicker = h.stockTicker;
    }
  });

  return {
    ticker: maxTicker,
    percent: Number(((maxVal / totalValue) * 100).toFixed(2)),
  };
}

/**
 * Evaluates and compiles comprehensive Portfolio Health metrics.
 */
export function calculateHealthScore(holdings: Holding[], stocks: Stock[], cashAmount: number): PortfolioHealthMetrics {
  if (holdings.length === 0) {
    return {
      diversificationScore: 0,
      diversificationLevel: 'Poor',
      sectorConcentration: 0,
      sectorBalance: 'Needs Improvement',
      largestHoldingPercent: 0,
      portfolioRisk: 'Low',
      cashAllocationPercent: 100,
      overallHealthScore: 0,
    };
  }

  const holdingsValue = calculatePortfolioValue(holdings, stocks);
  const totalValue = holdingsValue + cashAmount;

  // 1. Diversification
  const divScore = calculateDiversification(holdings, stocks);
  let divLevel: 'Poor' | 'Moderate' | 'Good' | 'Excellent' = 'Poor';
  if (divScore >= 80) divLevel = 'Excellent';
  else if (divScore >= 60) divLevel = 'Good';
  else if (divScore >= 40) divLevel = 'Moderate';

  // 2. Sector Concentration & Balance
  const sectors = Array.from(new Set(holdings.map((h) => {
    const stock = stocks.find((s) => s.ticker === h.stockTicker);
    return stock?.sector ?? 'Other';
  })));

  let maxSectorWeight = 0;
  sectors.forEach((sec) => {
    const weight = calculateSectorWeight(holdings, stocks, sec);
    if (weight > maxSectorWeight) maxSectorWeight = weight;
  });

  let sectorBal: 'Needs Improvement' | 'Balanced' | 'Highly Optimized' = 'Needs Improvement';
  if (maxSectorWeight <= 35) sectorBal = 'Highly Optimized';
  else if (maxSectorWeight <= 55) sectorBal = 'Balanced';

  // 3. Largest Holding Percentage
  const largest = calculateLargestHolding(holdings, stocks);

  // 4. Portfolio Risk (weighted based on volatility/rating proxy or default sectors)
  // Non-interest bank (JAIZBANK), Agriculture (OKOMUOIL) and Consumer stable (BUAFOODS) are low risk.
  // Industrial Goods (DANGCEM) is medium risk.
  let riskPoints = 0;
  let validHoldingsValue = 0;

  holdings.forEach((h) => {
    const stock = stocks.find((s) => s.ticker === h.stockTicker);
    if (stock) {
      const val = h.units * stock.currentPrice;
      validHoldingsValue += val;
      // Assign risk weights: JAIZBANK (Low - 1), DANGCEM (Med - 2.5), OKOMUOIL (Med - 2), BUAFOODS (Low - 1.5)
      let rWeight = 2; // default medium
      if (stock.ticker === 'JAIZBANK') rWeight = 1;
      else if (stock.ticker === 'BUAFOODS') rWeight = 1.5;
      else if (stock.ticker === 'DANGCEM') rWeight = 2;
      else if (stock.ticker === 'MTNN') rWeight = 2.5;
      riskPoints += rWeight * val;
    }
  });

  const avgRiskWeight = validHoldingsValue > 0 ? riskPoints / validHoldingsValue : 2;
  let pRisk: 'Low' | 'Medium' | 'High' = 'Medium';
  if (avgRiskWeight < 1.6) pRisk = 'Low';
  else if (avgRiskWeight > 2.6) pRisk = 'High';

  // 5. Cash Allocation
  const cashAlloc = totalValue > 0 ? (cashAmount / totalValue) * 100 : 100;

  // 6. Overall Health Score Calculation
  // 30% Diversification, 30% Sector concentration sanity, 20% Single position sanity, 20% Shariah Compliance & Cash balance ratio
  const sectorSanityScore = Math.max(0, 100 - (maxSectorWeight > 40 ? (maxSectorWeight - 40) * 1.5 : 0));
  const singleHoldingSanityScore = Math.max(0, 100 - (largest.percent > 30 ? (largest.percent - 30) * 2 : 0));
  
  // Halal compliance (we assume they are all halal since it's an Islamic Investment platform)
  const halalCompliance = 100; 

  const overall = Math.round(
    (divScore * 0.3) +
    (sectorSanityScore * 0.3) +
    (singleHoldingSanityScore * 0.2) +
    (halalCompliance * 0.2)
  );

  return {
    diversificationScore: divScore,
    diversificationLevel: divLevel,
    sectorConcentration: maxSectorWeight,
    sectorBalance: sectorBal,
    largestHoldingPercent: largest.percent,
    portfolioRisk: pRisk,
    cashAllocationPercent: Number(cashAlloc.toFixed(2)),
    overallHealthScore: Math.max(10, Math.min(100, overall)),
  };
}
