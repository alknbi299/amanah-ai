/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Holding, PortfolioStats } from '../types/portfolio.types';
import { Stock } from '../types/stock.types';
import { compilePortfolioStats } from '../utils/portfolio';

export interface IPortfolioService {
  calculateStats(holdings: Holding[], stocks: Stock[]): PortfolioStats;
  validateAllocationDrift(holdings: Holding[], stocks: Stock[]): { ticker: string; percentage: number; driftAlert: boolean }[];
}

export class PortfolioService implements IPortfolioService {
  calculateStats(holdings: Holding[], stocks: Stock[]): PortfolioStats {
    return compilePortfolioStats(holdings, stocks);
  }

  validateAllocationDrift(holdings: Holding[], stocks: Stock[]): { ticker: string; percentage: number; driftAlert: boolean }[] {
    let totalValue = 0;
    const values = holdings.map(h => {
      const stock = stocks.find(s => s.ticker === h.stockTicker);
      const val = h.units * (stock?.currentPrice || 0);
      totalValue += val;
      return { ticker: h.stockTicker, val };
    });

    if (totalValue === 0) return [];

    return values.map(v => {
      const percentage = (v.val / totalValue) * 100;
      return {
        ticker: v.ticker,
        percentage,
        driftAlert: percentage > 40 // Warning threshold is 40%
      };
    });
  }
}

export const portfolioService = new PortfolioService();
