/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useSettingsStore } from '../store/settings.store';

export function useTheme() {
  const { settings, updateSettings } = useSettingsStore();

  const toggleTheme = () => {
    let nextTheme: 'light' | 'dark' | 'system' = 'light';
    if (settings.theme === 'light') {
      nextTheme = 'dark';
    } else if (settings.theme === 'dark') {
      nextTheme = 'system';
    } else {
      nextTheme = 'light';
    }
    updateSettings({ theme: nextTheme });
  };

  const isDark = settings.theme === 'dark' || (
    settings.theme === 'system' && 
    typeof window !== 'undefined' && 
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  return {
    theme: settings.theme,
    isDark,
    toggleTheme,
  };
}
