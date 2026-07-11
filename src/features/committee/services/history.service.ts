/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CommitteeHistoryItem } from '../types/committee.types';
import { MOCK_COMMITTEE_HISTORY } from '../mock/committee.mock';

export class CommitteeHistoryService {
  private historyList: CommitteeHistoryItem[] = [...MOCK_COMMITTEE_HISTORY];

  /**
   * Returns all historical records across all reviewed assets
   */
  getHistory(): CommitteeHistoryItem[] {
    return this.historyList;
  }

  /**
   * Filters committee recommendations history by specific stock
   */
  getHistoryForStock(stockId: string): CommitteeHistoryItem[] {
    const formattedId = stockId.toUpperCase();
    return this.historyList.filter(item => item.stockId === formattedId);
  }

  /**
   * Commits a new history record into the ledger
   */
  addHistoryRecord(record: Omit<CommitteeHistoryItem, 'id'>): CommitteeHistoryItem {
    const newRecord: CommitteeHistoryItem = {
      id: `CH-${record.stockId}-${Math.round(Math.random() * 10000)}`,
      ...record
    };
    this.historyList.unshift(newRecord); // Prepend so it is chronological
    return newRecord;
  }
}

export const committeeHistoryService = new CommitteeHistoryService();
