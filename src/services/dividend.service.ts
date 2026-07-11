/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DividendHistoryItem } from '../types/stock.types';

export interface IDividendService {
  getDividendHistory(ticker: string): Promise<DividendHistoryItem[]>;
  getDividendSummary(ticker: string): Promise<{
    yieldPercent: number;
    growthRatePercent: number;
    annualPayout: number;
    futurePlaceholderScore: number;
  }>;
}

export class DividendService implements IDividendService {
  async getDividendHistory(ticker: string): Promise<DividendHistoryItem[]> {
    const baseAmount = ticker === 'DANGCEM' ? 30.00 :
                       ticker === 'MTNN' ? 10.00 :
                       ticker === 'BUAFOODS' ? 4.50 :
                       ticker === 'JAIZBANK' ? 0.08 :
                       ticker === 'NASCON' ? 12.00 :
                       ticker === 'OKOMUOIL' ? 50.00 :
                       ticker === 'UNILEVER' ? 0.75 : 1.50;

    const currentYield = ticker === 'DANGCEM' ? 2.68 :
                         ticker === 'MTNN' ? 5.12 :
                         ticker === 'BUAFOODS' ? 1.85 :
                         ticker === 'JAIZBANK' ? 4.80 :
                         ticker === 'NASCON' ? 6.49 :
                         ticker === 'OKOMUOIL' ? 4.25 :
                         ticker === 'UNILEVER' ? 3.91 : 0.0;

    return [
      {
        id: 'div-1',
        exDate: '2026-05-12',
        paymentDate: '2026-06-15',
        amount: baseAmount,
        yieldPercent: currentYield,
        growthPercent: 10.5,
        type: 'Final'
      },
      {
        id: 'div-2',
        exDate: '2025-11-04',
        paymentDate: '2025-12-10',
        amount: baseAmount * 0.4,
        yieldPercent: currentYield * 0.4,
        growthPercent: 8.2,
        type: 'Interim'
      },
      {
        id: 'div-3',
        exDate: '2025-05-18',
        paymentDate: '2025-06-20',
        amount: baseAmount * 0.9,
        yieldPercent: currentYield * 0.9,
        growthPercent: 7.5,
        type: 'Final'
      },
      {
        id: 'div-4',
        exDate: '2024-05-15',
        paymentDate: '2024-06-18',
        amount: baseAmount * 0.8,
        yieldPercent: currentYield * 0.8,
        growthPercent: 6.8,
        type: 'Final'
      }
    ];
  }

  async getDividendSummary(ticker: string) {
    const currentYield = ticker === 'DANGCEM' ? 2.68 :
                         ticker === 'MTNN' ? 5.12 :
                         ticker === 'BUAFOODS' ? 1.85 :
                         ticker === 'JAIZBANK' ? 4.80 :
                         ticker === 'NASCON' ? 6.49 :
                         ticker === 'OKOMUOIL' ? 4.25 :
                         ticker === 'UNILEVER' ? 3.91 : 0.0;

    const baseAmount = ticker === 'DANGCEM' ? 30.00 :
                       ticker === 'MTNN' ? 10.00 :
                       ticker === 'BUAFOODS' ? 4.50 :
                       ticker === 'JAIZBANK' ? 0.08 :
                       ticker === 'NASCON' ? 12.00 :
                       ticker === 'OKOMUOIL' ? 50.00 :
                       ticker === 'UNILEVER' ? 0.75 : 1.50;

    return {
      yieldPercent: currentYield,
      growthRatePercent: ticker === 'DANGCEM' ? 12.4 : ticker === 'MTNN' ? 9.8 : ticker === 'BUAFOODS' ? 15.2 : 6.5,
      annualPayout: baseAmount * 1.4,
      futurePlaceholderScore: 88 // Standby Shariah Purified Dividend score
    };
  }
}

export const dividendService = new DividendService();
