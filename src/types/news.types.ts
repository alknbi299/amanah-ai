/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SentimentType } from './market.types';

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  summary: string;
  sentiment: SentimentType;
  impactScore: number; // 1 to 10
  url?: string;
}
