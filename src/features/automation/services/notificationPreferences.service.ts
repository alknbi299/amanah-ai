/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NotificationPreferences } from '../types';
import { DEFAULT_PREFERENCES } from '../mock/mockData';

const STORAGE_KEY = 'amanah_automation_preferences';

export const notificationPreferencesService = {
  getPreferences: (): NotificationPreferences => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PREFERENCES));
      return DEFAULT_PREFERENCES;
    }
    try {
      return { ...DEFAULT_PREFERENCES, ...JSON.parse(data) } as NotificationPreferences;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  },

  savePreferences: (preferences: NotificationPreferences): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  }
};
