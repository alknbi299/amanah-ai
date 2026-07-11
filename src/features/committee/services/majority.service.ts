/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnalystEvaluation } from '../types/committee.types';
import { buildMajorityOpinion, buildMinorityOpinion, mergeAnalystOpinions } from '../utils/committee.utils';

export class MajorityService {
  /**
   * Synthesizes text representing the committee's spectrum of opinions
   */
  synthesizeOpinions(analysts: AnalystEvaluation[]): {
    majorityOpinion: string;
    minorityOpinion: string;
    mergedEvidence: {
      supportingEvidence: string[];
      risks: string[];
    };
  } {
    const majorityOpinion = buildMajorityOpinion(analysts);
    const minorityOpinion = buildMinorityOpinion(analysts);
    const mergedEvidence = mergeAnalystOpinions(analysts);

    return {
      majorityOpinion,
      minorityOpinion,
      mergedEvidence
    };
  }
}

export const majorityService = new MajorityService();
