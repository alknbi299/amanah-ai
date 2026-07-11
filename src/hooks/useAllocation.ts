/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { usePortfolioStore } from '../store/portfolio.store';
import { useMarketStore } from '../store/market.store';
import { calculateAssetAllocations } from '../utils/allocation';

export function useAllocation() {
  const { holdings } = usePortfolioStore();
  const { stocks } = useMarketStore();

  const allocations = calculateAssetAllocations(holdings, stocks);

  return {
    allocations,
  };
}
