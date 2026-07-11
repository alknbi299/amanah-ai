/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NewsItem } from '../types/news.types';

export interface INewsRepository {
  getLatestNews(): Promise<NewsItem[]>;
}

export class MockNewsRepository implements INewsRepository {
  async getLatestNews(): Promise<NewsItem[]> {
    return [
      {
        id: 'news-rep-1',
        title: 'Halal Auditing Standards Tightened in West Africa',
        source: 'Amanah AI Compliance Desk',
        date: new Date().toLocaleDateString(),
        summary: 'New guidelines proposed for checking non-operating cash investments under AAOIFI strict purification rules.',
        sentiment: 'Neutral',
        impactScore: 7,
      }
    ];
  }
}

export const newsRepository = new MockNewsRepository();
