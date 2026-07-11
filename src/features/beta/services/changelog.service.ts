/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChangelogItem } from '../types';
import { buildReleaseNotes } from '../utils';

export const changelogService = {
  getChangelog: (): ChangelogItem[] => {
    return buildReleaseNotes();
  },

  getLatestVersion: (): string => {
    const notes = buildReleaseNotes();
    return notes[0]?.version || '1.19.0-beta';
  }
};
