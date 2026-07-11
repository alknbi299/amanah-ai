/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NewsItem } from '../types/news.types';

export interface INewsService {
  getNewsForTicker(ticker: string): Promise<NewsItem[]>;
  getAllNews(): Promise<NewsItem[]>;
  getNewsByCategory(category: 'company' | 'market' | 'announcements' | 'filings' | 'dividend' | 'results' | 'macro'): Promise<NewsItem[]>;
}

export class NewsService implements INewsService {
  private newsItems: (NewsItem & { category: string; ticker?: string })[] = [
    {
      id: 'n-1',
      title: 'DANGCEM Dual Listing Plans Under Scrutiny',
      source: 'Amanah AI Compliance Desk',
      date: '2026-07-04',
      summary: 'Dangote Cement Dual-listing strategies are being analysed by regional compliance experts. Shariah ratios remain firmly inside green boundaries.',
      sentiment: 'Bullish',
      impactScore: 8,
      category: 'announcements',
      ticker: 'DANGCEM'
    },
    {
      id: 'n-2',
      title: 'MTN Nigeria Secures CBN MoMo Licensing Extensions',
      source: 'Nigerian Business Day',
      date: '2026-07-03',
      summary: 'MoMo PSB obtains key functional sandbox extensions to expand micro-financing products, boosting financial inclusion.',
      sentiment: 'Bullish',
      impactScore: 9,
      category: 'company',
      ticker: 'MTNN'
    },
    {
      id: 'n-3',
      title: 'Central Bank of Nigeria Maintains Islamic Banking Standing Rates',
      source: 'Reuters Africa',
      date: '2026-07-02',
      summary: 'Apex bank preserves liquidity supporting windows for ethical non-interest banks, promoting industrial expansion.',
      sentiment: 'Bullish',
      impactScore: 7,
      category: 'macro'
    },
    {
      id: 'n-4',
      title: 'BUA Foods Q2 Earnings Beat Estimates Comfortably',
      source: 'NGX Official Filings',
      date: '2026-06-30',
      summary: 'Net margins widened to 28% as wheat supply logistics and local milling plants reached record utilization output.',
      sentiment: 'Bullish',
      impactScore: 9,
      category: 'results',
      ticker: 'BUAFOODS'
    },
    {
      id: 'n-5',
      title: 'Jaiz Bank Declares Record interim Profit Sharing Ratios',
      source: 'Islamic Finance Weekly',
      date: '2026-06-28',
      summary: 'Jaiz Bank PLC announces high dividend payout yield expectations for upcoming cycles on the back of rising Islamic finance assets.',
      sentiment: 'Bullish',
      impactScore: 8,
      category: 'dividend',
      ticker: 'JAIZBANK'
    },
    {
      id: 'n-6',
      title: 'Okomu Oil Plantation Expansion Project Approved',
      source: 'Agriculture Focus',
      date: '2026-06-25',
      summary: 'Edo State regulatory council grants Okomu Oil Palm clear rights to expand processing mills by 10,000 hectares.',
      sentiment: 'Bullish',
      impactScore: 8,
      category: 'company',
      ticker: 'OKOMUOIL'
    },
    {
      id: 'n-7',
      title: 'NASCON Consolidated Transport Overhead Dampens Margins',
      source: 'NGX Filings Desk',
      date: '2026-06-22',
      summary: 'High diesel prices challenge domestic freight lines, though culinary salt volumes stay resilient at peak retail price tags.',
      sentiment: 'Neutral',
      impactScore: 5,
      category: 'results',
      ticker: 'NASCON'
    },
    {
      id: 'n-8',
      title: 'Unilever Shariah Ratio Audit Results Complete',
      source: 'Amanah AI Compliance Desk',
      date: '2026-06-18',
      summary: 'Unilever Nigeria annual asset audit confirms cash-at-bank interest metrics satisfy global AAOIFI guidelines completely.',
      sentiment: 'Bullish',
      impactScore: 7,
      category: 'filings',
      ticker: 'UNILEVER'
    },
    {
      id: 'n-9',
      title: 'NGX All-Share Index Flirts with Historic Highs',
      source: 'Nigerian Business Day',
      date: '2026-07-05',
      summary: 'Domestic retail capital continues to pour into primary industrial and telecom counters, maintaining positive breadth ratios.',
      sentiment: 'Bullish',
      impactScore: 8,
      category: 'market'
    }
  ];

  async getNewsForTicker(ticker: string): Promise<NewsItem[]> {
    const tickerNews = this.newsItems.filter((n) => n.ticker === ticker);
    if (tickerNews.length === 0) {
      return [
        {
          id: `news-fallback-${ticker}`,
          title: `${ticker} Shariah Compliance Re-certified`,
          source: 'Amanah AI Compliance Desk',
          date: '2026-07-05',
          summary: `The quarterly audit has re-confirmed that ${ticker} adheres to standard AAOIFI financial ratio ceilings with stable operations.`,
          sentiment: 'Bullish',
          impactScore: 7
        }
      ];
    }
    return tickerNews;
  }

  async getAllNews(): Promise<NewsItem[]> {
    return this.newsItems;
  }

  async getNewsByCategory(category: 'company' | 'market' | 'announcements' | 'filings' | 'dividend' | 'results' | 'macro'): Promise<NewsItem[]> {
    return this.newsItems.filter((n) => n.category === category);
  }
}

export const newsService = new NewsService();

