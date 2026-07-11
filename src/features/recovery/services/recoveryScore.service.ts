/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject } from '../../signals/types/signals.types';
import { calculateRecoveryScore, groupRecoverySignals } from '../utils/recovery.utils';

export const recoveryScoreService = {
  /**
   * Evaluates the absolute quality score of recovery evidence.
   */
  getRecoveryScore(signals: SignalObject[]): number {
    return calculateRecoveryScore(signals);
  },

  /**
   * Computes the segment weights across categories.
   */
  getCategoryScores(signals: SignalObject[]) {
    return groupRecoverySignals(signals).scores;
  }
};
