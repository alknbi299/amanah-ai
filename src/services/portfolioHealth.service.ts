/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Holding } from '../types/portfolio.types';
import { Stock } from '../types/stock.types';

export interface IPortfolioHealthService {
  checkHealth(holdings: Holding[], stocks: Stock[]): {
    score: number;
    status: 'Excellent' | 'Good' | 'Fair' | 'Critical';
    warnings: string[];
  };
}

export class PortfolioHealthService implements IPortfolioHealthService {
  checkHealth(holdings: Holding[], stocks: Stock[]): {
    score: number;
    status: 'Excellent' | 'Good' | 'Fair' | 'Critical';
    warnings: string[];
  } {
    const warnings: string[] = [];
    let nonHalalValue = 0;
    let totalValue = 0;

    holdings.forEach((h) => {
      const stock = stocks.find((s) => s.ticker === h.stockTicker);
      if (stock) {
        const val = h.units * stock.currentPrice;
        totalValue += val;
        if (stock.halalStatus !== 'Halal') {
          nonHalalValue += val;
          warnings.push(`Portfolio contains non-compliant asset: ${stock.ticker} (${stock.halalReason})`);
        }
      }
    });

    if (totalValue === 0) {
      return { score: 100, status: 'Excellent', warnings: [] };
    }

    const nonHalalRatio = nonHalalValue / totalValue;
    let score = 100 - nonHalalRatio * 100;

    // Check single stock allocation ceiling (40%)
    holdings.forEach((h) => {
      const stock = stocks.find((s) => s.ticker === h.stockTicker);
      if (stock) {
        const percentage = ((h.units * stock.currentPrice) / totalValue) * 100;
        if (percentage > 40) {
          score -= 10;
          warnings.push(`High concentration risk: ${stock.ticker} occupies ${percentage.toFixed(1)}% of your portfolio.`);
        }
      }
    });

    // Score classification
    let status: 'Excellent' | 'Good' | 'Fair' | 'Critical' = 'Excellent';
    if (score < 50) status = 'Critical';
    else if (score < 75) status = 'Fair';
    else if (score < 90) status = 'Good';

    return {
      score: Math.max(0, score),
      status,
      warnings,
    };
  }
}

export const portfolioHealthService = new PortfolioHealthService();
