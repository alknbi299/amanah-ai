/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Stock } from '../types/stock.types';
import { MOCK_STOCKS } from '../constants/mockData';

export interface IMarketRepository {
  fetchMarketTickers(): Promise<Stock[]>;
  fetchTickerDetails(ticker: string): Promise<Stock | null>;
}

export class MockMarketRepository implements IMarketRepository {
  async fetchMarketTickers(): Promise<Stock[]> {
    return MOCK_STOCKS;
  }

  async fetchTickerDetails(ticker: string): Promise<Stock | null> {
    return MOCK_STOCKS.find((s) => s.ticker === ticker) || null;
  }
}

export const marketRepository = new MockMarketRepository();
