/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { usePortfolioStore } from '../store/portfolio.store';
import { useSettingsStore } from '../store/settings.store';
import { useUIStore } from '../store/ui.store';

export function usePortfolio() {
  const { holdings, addHolding, updateHolding, deleteHolding, getPortfolioStats } = usePortfolioStore();
  const { settings } = useSettingsStore();
  const { setView } = useUIStore();

  const stats = getPortfolioStats();
  const currencySymbol = settings.currency === 'NGN' ? '₦' : '$';
  const currencyRate = settings.currency === 'NGN' ? 1 : 0.00065;

  return {
    holdings,
    stats,
    currencySymbol,
    currencyRate,
    addHolding,
    updateHolding,
    deleteHolding,
    setView,
  };
}
