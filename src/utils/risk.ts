/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RiskPreference } from '../types/user.types';
import { RISK_PROFILES } from '../constants/risk';

export function getRiskProfileDetails(risk: RiskPreference) {
  return RISK_PROFILES[risk] || RISK_PROFILES['Ethical-Growth'];
}
