/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type HalalStatus = 'Halal' | 'Doubtful' | 'Non-Halal';
export type RecommendationType = 'Buy' | 'Hold' | 'Sell' | 'Under Review';
export type SentimentType = 'Bullish' | 'Neutral' | 'Bearish';

export interface MarketMetrics {
  currentPrice: number;
  prevClose: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  peRatio: number;
  dividendYield: number;
}
