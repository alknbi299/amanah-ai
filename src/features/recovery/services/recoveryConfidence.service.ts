/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject } from '../../signals/types/signals.types';
import { RecoveryConfidence } from '../types/recovery.types';
import { calculateRecoveryConfidence, calculateRecoveryProbability } from '../utils/recovery.utils';

export const recoveryConfidenceService = {
  /**
   * Calculates structural data coverage confidence.
   */
  getRecoveryConfidence(signals: SignalObject[]): RecoveryConfidence {
    return calculateRecoveryConfidence(signals);
  },

  /**
   * Resolves probability of the forming recovery under current evidence.
   */
  getRecoveryProbability(score: number, confidence: RecoveryConfidence): number {
    return calculateRecoveryProbability(score, confidence);
  },

  /**
   * Formulates descriptive statements of why a confidence tier was assigned.
   */
  getConfidenceJustification(confidence: RecoveryConfidence, signalsCount: number): string {
    if (signalsCount === 0) {
      return 'No active telemetry was detected for this asset. Calculations are based on fallback market baseline thresholds.';
    }
    switch (confidence) {
      case 'Very High':
        return 'Multi-sourced, high-integrity filings and technical telemetry strongly reinforce this calculation. Data gaps are sub-critical.';
      case 'High':
        return 'Reliable evidence and primary regulatory filings support this trace, with minor omissions in non-critical reporting channels.';
      case 'Medium':
        return 'Available signals are moderately distributed, but a lack of recent audited reports suggests keeping a risk-weighted stance.';
      case 'Low':
        return 'Calculations are constrained by significant data gaps, delayed reporting, or single-source dependency. High risk threshold.';
    }
  }
};
