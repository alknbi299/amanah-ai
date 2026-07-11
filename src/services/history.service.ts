/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HistoricalPricePoint } from '../types/stock.types';
import { MOCK_STOCKS } from '../constants/mockData';

export interface IHistoryService {
  getHistoricalPrices(ticker: string, range: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '5Y' | 'Max'): Promise<HistoricalPricePoint[]>;
}

export class HistoryService implements IHistoryService {
  async getHistoricalPrices(ticker: string, range: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '5Y' | 'Max'): Promise<HistoricalPricePoint[]> {
    const stock = MOCK_STOCKS.find((s) => s.ticker === ticker);
    const currentPrice = stock ? stock.currentPrice : 100.00;

    let pointsCount = 30;
    let multiplier = 1;

    switch (range) {
      case '1D':
        pointsCount = 24; // Hourly
        multiplier = 0.01;
        break;
      case '1W':
        pointsCount = 7;
        multiplier = 0.03;
        break;
      case '1M':
        pointsCount = 30;
        multiplier = 0.05;
        break;
      case '3M':
        pointsCount = 90;
        multiplier = 0.10;
        break;
      case '6M':
        pointsCount = 180;
        multiplier = 0.15;
        break;
      case '1Y':
        pointsCount = 250;
        multiplier = 0.25;
        break;
      case '5Y':
        pointsCount = 60; // Monthly points over 5 years
        multiplier = 0.60;
        break;
      case 'Max':
        pointsCount = 120; // Monthly points
        multiplier = 1.20;
        break;
    }

    const data: HistoricalPricePoint[] = [];
    const now = new Date();

    // Create a deterministic seeded random curve so charts stay stable on refresh
    let seed = ticker.charCodeAt(0) + ticker.charCodeAt(1) + (range.charCodeAt(0) || 0);
    const randomSeeded = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    let price = currentPrice * (1 - multiplier * 0.4); // Start lower or offset

    for (let i = 0; i < pointsCount; i++) {
      const date = new Date(now.getTime());
      
      if (range === '1D') {
        date.setHours(now.getHours() - (pointsCount - i));
      } else if (range === '1W' || range === '1M' || range === '3M' || range === '6M' || range === '1Y') {
        date.setDate(now.getDate() - (pointsCount - i));
      } else {
        date.setMonth(now.getMonth() - (pointsCount - i));
      }

      const pctChange = (randomSeeded() - 0.47) * multiplier * 0.15; // slightly upward biased
      price = price * (1 + pctChange);

      // Force boundary checks
      if (price <= 0) price = currentPrice * 0.1;

      const high = price * (1 + randomSeeded() * 0.015);
      const low = price * (1 - randomSeeded() * 0.015);
      const open = price * (1 + (randomSeeded() - 0.5) * 0.01);
      const close = price;
      const volume = Math.floor((randomSeeded() * 500000) + 100000);

      const dateStr = range === '1D' 
        ? date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        : date.toISOString().split('T')[0];

      data.push({
        date: dateStr,
        open: Number(open.toFixed(2)),
        high: Number(high.toFixed(2)),
        low: Number(low.toFixed(2)),
        close: Number(close.toFixed(2)),
        volume
      });
    }

    // Ensure last element matches current price closely
    if (data.length > 0) {
      data[data.length - 1].close = currentPrice;
    }

    return data;
  }
}

export const historyService = new HistoryService();
