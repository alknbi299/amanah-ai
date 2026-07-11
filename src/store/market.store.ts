/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { Stock } from '../types/stock.types';
import { MOCK_STOCKS } from '../constants/mockData';

interface MarketState {
  stocks: Stock[];
  updateStockPrice: (ticker: string, newPrice: number) => void;
}

export const useMarketStore = create<MarketState>((set) => ({
  stocks: MOCK_STOCKS,
  updateStockPrice: (ticker, newPrice) => {
    set((state) => ({
      stocks: state.stocks.map((s) => {
        if (s.ticker === ticker) {
          const change = newPrice - s.prevClose;
          const changePercent = s.prevClose > 0 ? (change / s.prevClose) * 100 : 0;
          return {
            ...s,
            currentPrice: newPrice,
            change,
            changePercent,
          };
        }
        return s;
      }),
    }));
  },
}));
