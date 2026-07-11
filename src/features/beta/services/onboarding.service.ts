/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { trackOnboarding } from '../utils';

const KEY = 'amanah_onboarding_completed';

export const onboardingService = {
  isCompleted: (): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(KEY) === 'true';
  },

  setCompleted: (completed: boolean): void => {
    localStorage.setItem(KEY, completed ? 'true' : 'false');
    trackOnboarding(4, completed ? 'complete' : 'start');
  },

  reset: (): void => {
    localStorage.removeItem(KEY);
    trackOnboarding(1, 'start');
  }
};
