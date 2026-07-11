/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Holding } from '../types/portfolio.types';

export interface IPortfolioRepository {
  fetchHoldings(): Promise<Holding[]>;
  saveHolding(holding: Holding): Promise<void>;
  deleteHolding(ticker: string): Promise<void>;
}

export class LocalStoragePortfolioRepository implements IPortfolioRepository {
  private key = 'amanah-portfolio-holdings';

  async fetchHoldings(): Promise<Holding[]> {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(this.key);
    if (!stored) return [];
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }

  async saveHolding(holding: Holding): Promise<void> {
    if (typeof window === 'undefined') return;
    const current = await this.fetchHoldings();
    const idx = current.findIndex(h => h.stockTicker === holding.stockTicker);
    if (idx > -1) {
      current[idx] = holding;
    } else {
      current.push(holding);
    }
    localStorage.setItem(this.key, JSON.stringify(current));
  }

  async deleteHolding(ticker: string): Promise<void> {
    if (typeof window === 'undefined') return;
    const current = await this.fetchHoldings();
    const updated = current.filter(h => h.stockTicker !== ticker);
    localStorage.setItem(this.key, JSON.stringify(updated));
  }
}

export const portfolioRepository = new LocalStoragePortfolioRepository();
