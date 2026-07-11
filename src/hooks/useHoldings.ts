/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { usePortfolioStore } from '../store/portfolio.store';

export function useHoldings() {
  const { holdings, addHolding, updateHolding, deleteHolding } = usePortfolioStore();

  return {
    holdings,
    addHolding,
    updateHolding,
    deleteHolding,
  };
}
