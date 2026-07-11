/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useSettingsStore } from '../store/settings.store';

export function useSettings() {
  const { settings, updateSettings } = useSettingsStore();

  return {
    settings,
    updateSettings,
  };
}
