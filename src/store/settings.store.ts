/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { UserSettings } from '../types/user.types';
import { ThemeType } from '../types/theme.types';

interface SettingsState {
  settings: UserSettings;
  updateSettings: (settings: Partial<UserSettings>) => void;
}

const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  notificationsEnabled: true,
  currency: 'NGN',
  riskPreference: 'Ethical-Growth',
  autoRebalanceAlerts: true,
  halalStrictness: 'standard',
};

export function applyTheme(theme: ThemeType) {
  if (typeof window === 'undefined') return;
  let isDark = false;
  if (theme === 'dark') {
    isDark = true;
  } else if (theme === 'system') {
    isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  
  if (isDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

const initialTheme = (typeof window !== 'undefined' && localStorage.getItem('amanah-theme') as ThemeType) || 'light';
if (typeof window !== 'undefined') {
  applyTheme(initialTheme);
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: {
    ...DEFAULT_SETTINGS,
    theme: initialTheme
  },
  updateSettings: (newSettings) => {
    set((state) => {
      const merged = { ...state.settings, ...newSettings };
      if (typeof window !== 'undefined') {
        localStorage.setItem('amanah-theme', merged.theme);
        applyTheme(merged.theme);
      }
      return { settings: merged };
    });
  },
}));
