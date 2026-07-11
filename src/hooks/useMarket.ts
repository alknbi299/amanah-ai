/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMarketStore } from '../store/market.store';

export function useMarket() {
  const { stocks, updateStockPrice } = useMarketStore();

  return {
    stocks,
    updateStockPrice,
  };
}
