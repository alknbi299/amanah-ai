/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BetaSettings } from '../types';

const KEY = 'amanah_beta_settings';

const DEFAULT_SETTINGS: BetaSettings = {
  joinBeta: true,
  leaveBeta: false,
  shareDiagnostics: true,
  shareAnonymousUsage: true,
  receiveBetaUpdates: true,
  receiveExperimentalFeatures: false
};

export const betaService = {
  getSettings: (): BetaSettings => {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS;
    const stored = localStorage.getItem(KEY);
    if (!stored) {
      localStorage.setItem(KEY, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  updateSettings: (settings: Partial<BetaSettings>): BetaSettings => {
    const current = betaService.getSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  }
};
