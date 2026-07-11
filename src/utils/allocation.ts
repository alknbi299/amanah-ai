/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Holding } from '../types/portfolio.types';
import { Stock } from '../types/stock.types';

export interface AllocationPercentage {
  ticker: string;
  name: string;
  value: number;
  percentage: number;
}

export function calculateAssetAllocations(holdings: Holding[], stocks: Stock[]): AllocationPercentage[] {
  let totalValue = 0;
  const values = holdings.map(h => {
    const stock = stocks.find(s => s.ticker === h.stockTicker);
    const value = h.units * (stock?.currentPrice || 0);
    totalValue += value;
    return {
      ticker: h.stockTicker,
      name: stock?.name || h.stockTicker,
      value
    };
  });

  if (totalValue === 0) return [];

  return values.map(v => ({
    ...v,
    percentage: (v.value / totalValue) * 100
  })).sort((a, b) => b.value - a.value);
}
