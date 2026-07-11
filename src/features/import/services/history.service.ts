/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ImportHistoryItem, ImportReport } from '../types';
import { INITIAL_IMPORT_HISTORY, MOCK_IMPORT_REPORTS } from '../mock/mockData';

export interface HistoryService {
  getHistory: () => ImportHistoryItem[];
  addHistoryItem: (item: ImportHistoryItem) => void;
  getReport: (historyId: string) => ImportReport | null;
  addReport: (historyId: string, report: ImportReport) => void;
}

const STORAGE_KEY_HIST = 'amanah_import_history';
const STORAGE_KEY_RPT = 'amanah_import_reports';

export const historyService: HistoryService = {
  getHistory: () => {
    const data = localStorage.getItem(STORAGE_KEY_HIST);
    if (!data) {
      localStorage.setItem(STORAGE_KEY_HIST, JSON.stringify(INITIAL_IMPORT_HISTORY));
      return INITIAL_IMPORT_HISTORY;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_IMPORT_HISTORY;
    }
  },

  addHistoryItem: (item: ImportHistoryItem) => {
    const current = historyService.getHistory();
    const updated = [item, ...current];
    localStorage.setItem(STORAGE_KEY_HIST, JSON.stringify(updated));
  },

  getReport: (historyId: string) => {
    // Check local storage first
    const data = localStorage.getItem(STORAGE_KEY_RPT);
    let reportsMap: Record<string, ImportReport> = MOCK_IMPORT_REPORTS;
    if (data) {
      try {
        reportsMap = { ...MOCK_IMPORT_REPORTS, ...JSON.parse(data) };
      } catch {
        // use default mock
      }
    }
    return reportsMap[historyId] || null;
  },

  addReport: (historyId: string, report: ImportReport) => {
    const data = localStorage.getItem(STORAGE_KEY_RPT);
    let reportsMap: Record<string, ImportReport> = {};
    if (data) {
      try {
        reportsMap = JSON.parse(data);
      } catch {
        reportsMap = {};
      }
    }
    reportsMap[historyId] = report;
    localStorage.setItem(STORAGE_KEY_RPT, JSON.stringify(reportsMap));
  }
};
