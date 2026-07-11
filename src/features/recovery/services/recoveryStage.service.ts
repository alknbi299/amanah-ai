/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject } from '../../signals/types/signals.types';
import { RecoveryStage, RecoveryStrength } from '../types/recovery.types';
import { calculateRecoveryStage, calculateRecoveryStrength } from '../utils/recovery.utils';

export const recoveryStageService = {
  /**
   * Resolves the current recovery stage.
   */
  getRecoveryStage(score: number, signals: SignalObject[]): RecoveryStage {
    return calculateRecoveryStage(score, signals);
  },

  /**
   * Resolves qualitative strength metrics.
   */
  getRecoveryStrength(score: number): RecoveryStrength {
    return calculateRecoveryStrength(score);
  }
};
