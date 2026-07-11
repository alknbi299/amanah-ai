/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HistoricalEarningsItem } from '../types/stock.types';

export interface IEarningsService {
  getEarningsHistory(ticker: string): Promise<HistoricalEarningsItem[]>;
}

export class EarningsService implements IEarningsService {
  async getEarningsHistory(ticker: string): Promise<HistoricalEarningsItem[]> {
    // Return structured mock historical earnings comparisons
    const baseEps = ticker === 'DANGCEM' ? 22.30 :
                    ticker === 'MTNN' ? 11.80 :
                    ticker === 'BUAFOODS' ? 4.50 :
                    ticker === 'JAIZBANK' ? 0.35 :
                    ticker === 'NASCON' ? 3.50 :
                    ticker === 'OKOMUOIL' ? 24.00 :
                    ticker === 'UNILEVER' ? 1.15 : 2.00;

    const baseRev = ticker === 'DANGCEM' ? 450.0 :
                    ticker === 'MTNN' ? 520.0 :
                    ticker === 'BUAFOODS' ? 180.0 :
                    ticker === 'JAIZBANK' ? 12.0 :
                    ticker === 'NASCON' ? 24.0 :
                    ticker === 'OKOMUOIL' ? 35.0 :
                    ticker === 'UNILEVER' ? 22.0 : 30.0; // In Billions

    return [
      {
        period: 'Q2 2026',
        epsEstimate: baseEps * 0.25,
        epsActual: baseEps * 0.27,
        revenueEstimate: baseRev * 1.02,
        revenueActual: baseRev * 1.05
      },
      {
        period: 'Q1 2026',
        epsEstimate: baseEps * 0.23,
        epsActual: baseEps * 0.24,
        revenueEstimate: baseRev * 0.98,
        revenueActual: baseRev * 1.00
      },
      {
        period: 'Q4 2025',
        epsEstimate: baseEps * 0.26,
        epsActual: baseEps * 0.25,
        revenueEstimate: baseRev * 1.05,
        revenueActual: baseRev * 1.04
      },
      {
        period: 'Q3 2025',
        epsEstimate: baseEps * 0.22,
        epsActual: baseEps * 0.24,
        revenueEstimate: baseRev * 0.95,
        revenueActual: baseRev * 0.97
      }
    ];
  }
}

export const earningsService = new EarningsService();
