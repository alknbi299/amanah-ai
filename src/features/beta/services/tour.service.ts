/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const KEY = 'amanah_tour_completed';

export const tourService = {
  isCompleted: (): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(KEY) === 'true';
  },

  setCompleted: (completed: boolean): void => {
    localStorage.setItem(KEY, completed ? 'true' : 'false');
  },

  reset: (): void => {
    localStorage.removeItem(KEY);
  }
};
