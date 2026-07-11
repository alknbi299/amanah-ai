/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ThemeType } from './theme.types';

export type RiskPreference = 'Conservative' | 'Moderate' | 'Aggressive' | 'Ethical-Growth';

export interface UserSettings {
  theme: ThemeType;
  notificationsEnabled: boolean;
  currency: 'NGN' | 'USD';
  riskPreference: RiskPreference;
  autoRebalanceAlerts: boolean;
  halalStrictness: 'standard' | 'strict';
}
