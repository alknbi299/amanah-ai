/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CsvColumnMapping } from '../types';

export interface MappingService {
  getSavedMappings: () => CsvColumnMapping | null;
  saveMapping: (mapping: CsvColumnMapping) => void;
}

const STORAGE_KEY = 'amanah_csv_mapping';

export const mappingService: MappingService = {
  getSavedMappings: () => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  },

  saveMapping: (mapping: CsvColumnMapping) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mapping));
  }
};
