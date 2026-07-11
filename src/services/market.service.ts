/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Stock } from '../types/stock.types';
import { MOCK_STOCKS } from '../constants/mockData';

export interface IMarketService {
  getStocks(): Promise<Stock[]>;
  getStockByTicker(ticker: string): Promise<Stock | null>;
  searchStocks(query: string): Promise<Stock[]>;
}

export class MarketService implements IMarketService {
  async getStocks(): Promise<Stock[]> {
    return MOCK_STOCKS;
  }

  async getStockByTicker(ticker: string): Promise<Stock | null> {
    const stock = MOCK_STOCKS.find((s) => s.ticker === ticker);
    return stock || null;
  }

  async searchStocks(query: string): Promise<Stock[]> {
    const term = query.toLowerCase();
    return MOCK_STOCKS.filter(
      (s) => s.ticker.toLowerCase().includes(term) || s.name.toLowerCase().includes(term)
    );
  }
}

export const marketService = new MarketService();
