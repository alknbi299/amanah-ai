/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QuarterlyReport, AnnualReport } from '../types/stock.types';

export interface IFinancialsService {
  getQuarterlyReports(ticker: string): Promise<QuarterlyReport[]>;
  getAnnualReports(ticker: string): Promise<AnnualReport[]>;
  getFinancialHighlights(ticker: string): Promise<{
    revenue: number;
    netIncome: number;
    operatingMargin: number;
    grossMargin: number;
    cashFlow: number;
    debtToEquity: number;
    roe: number;
    roa: number;
  }>;
}

export class FinancialsService implements IFinancialsService {
  async getQuarterlyReports(ticker: string): Promise<QuarterlyReport[]> {
    // Generate high quality mock quarterly reports
    const baseRevenue = ticker === 'DANGCEM' ? 450000000000 :
                        ticker === 'MTNN' ? 520000000000 :
                        ticker === 'BUAFOODS' ? 180000000000 :
                        ticker === 'JAIZBANK' ? 12000000000 :
                        ticker === 'NASCON' ? 24000000000 :
                        ticker === 'OKOMUOIL' ? 35000000000 :
                        ticker === 'UNILEVER' ? 22000000000 : 30000000000;

    const baseNetIncome = ticker === 'DANGCEM' ? 95000000000 :
                          ticker === 'MTNN' ? 62000000000 :
                          ticker === 'BUAFOODS' ? 42000000000 :
                          ticker === 'JAIZBANK' ? 2800000000 :
                          ticker === 'NASCON' ? 4100000000 :
                          ticker === 'OKOMUOIL' ? 9500000000 :
                          ticker === 'UNILEVER' ? 2100000000 : 3500000000;

    return [
      {
        period: 'Q2 2026',
        revenue: baseRevenue * 1.05,
        netIncome: baseNetIncome * 1.08,
        operatingMargin: ticker === 'DANGCEM' ? 32.5 : ticker === 'MTNN' ? 41.2 : 25.0,
        grossMargin: ticker === 'DANGCEM' ? 58.2 : ticker === 'MTNN' ? 65.4 : 45.0,
        eps: ticker === 'DANGCEM' ? 5.50 : ticker === 'MTNN' ? 3.10 : 1.25,
        cashFlow: baseNetIncome * 1.25,
        revenueGrowthPercent: 8.4,
        netIncomeGrowthPercent: 12.1
      },
      {
        period: 'Q1 2026',
        revenue: baseRevenue,
        netIncome: baseNetIncome,
        operatingMargin: ticker === 'DANGCEM' ? 31.0 : ticker === 'MTNN' ? 39.8 : 24.5,
        grossMargin: ticker === 'DANGCEM' ? 56.5 : ticker === 'MTNN' ? 63.2 : 44.2,
        eps: ticker === 'DANGCEM' ? 5.10 : ticker === 'MTNN' ? 2.95 : 1.15,
        cashFlow: baseNetIncome * 1.15,
        revenueGrowthPercent: 6.2,
        netIncomeGrowthPercent: 9.5
      },
      {
        period: 'Q4 2025',
        revenue: baseRevenue * 0.98,
        netIncome: baseNetIncome * 0.95,
        operatingMargin: ticker === 'DANGCEM' ? 30.2 : ticker === 'MTNN' ? 38.5 : 23.8,
        grossMargin: ticker === 'DANGCEM' ? 55.0 : ticker === 'MTNN' ? 61.8 : 43.0,
        eps: ticker === 'DANGCEM' ? 4.90 : ticker === 'MTNN' ? 2.80 : 1.05,
        cashFlow: baseNetIncome * 1.05,
        revenueGrowthPercent: 5.1,
        netIncomeGrowthPercent: 7.8
      }
    ];
  }

  async getAnnualReports(ticker: string): Promise<AnnualReport[]> {
    const baseRevenue = ticker === 'DANGCEM' ? 1800000000000 :
                        ticker === 'MTNN' ? 2000000000000 :
                        ticker === 'BUAFOODS' ? 720000000000 :
                        ticker === 'JAIZBANK' ? 48000000000 :
                        ticker === 'NASCON' ? 96000000000 :
                        ticker === 'OKOMUOIL' ? 140000000000 :
                        ticker === 'UNILEVER' ? 88000000000 : 120000000000;

    const baseNetIncome = ticker === 'DANGCEM' ? 380000000000 :
                          ticker === 'MTNN' ? 240000000000 :
                          ticker === 'BUAFOODS' ? 168000000000 :
                          ticker === 'JAIZBANK' ? 11200000000 :
                          ticker === 'NASCON' ? 16400000000 :
                          ticker === 'OKOMUOIL' ? 38000000000 :
                          ticker === 'UNILEVER' ? 8400000000 : 14000000000;

    return [
      {
        year: '2025',
        revenue: baseRevenue,
        netIncome: baseNetIncome,
        eps: ticker === 'DANGCEM' ? 22.30 : ticker === 'MTNN' ? 11.80 : 4.50,
        totalAssets: baseRevenue * 1.8,
        totalLiabilities: baseRevenue * 0.7,
        operatingCashFlow: baseNetIncome * 1.3,
        dividendPerShare: ticker === 'DANGCEM' ? 30.00 : ticker === 'MTNN' ? 10.00 : 2.50,
        auditOpinion: 'Unmodified / Clean'
      },
      {
        year: '2024',
        revenue: baseRevenue * 0.88,
        netIncome: baseNetIncome * 0.85,
        eps: ticker === 'DANGCEM' ? 19.60 : ticker === 'MTNN' ? 10.05 : 3.80,
        totalAssets: baseRevenue * 1.6,
        totalLiabilities: baseRevenue * 0.65,
        operatingCashFlow: baseNetIncome * 1.15,
        dividendPerShare: ticker === 'DANGCEM' ? 28.00 : ticker === 'MTNN' ? 9.20 : 2.20,
        auditOpinion: 'Unmodified / Clean'
      }
    ];
  }

  async getFinancialHighlights(ticker: string) {
    const baseRevenue = ticker === 'DANGCEM' ? 1800000000000 :
                        ticker === 'MTNN' ? 2000000000000 :
                        ticker === 'BUAFOODS' ? 720000000000 :
                        ticker === 'JAIZBANK' ? 48000000000 :
                        ticker === 'NASCON' ? 96000000000 :
                        ticker === 'OKOMUOIL' ? 140000000000 :
                        ticker === 'UNILEVER' ? 88000000000 : 120000000000;

    const baseNetIncome = ticker === 'DANGCEM' ? 380000000000 :
                          ticker === 'MTNN' ? 240000000000 :
                          ticker === 'BUAFOODS' ? 168000000000 :
                          ticker === 'JAIZBANK' ? 11200000000 :
                          ticker === 'NASCON' ? 16400000000 :
                          ticker === 'OKOMUOIL' ? 38000000000 :
                          ticker === 'UNILEVER' ? 8400000000 : 14000000000;

    return {
      revenue: baseRevenue,
      netIncome: baseNetIncome,
      operatingMargin: ticker === 'DANGCEM' ? 32.5 : ticker === 'MTNN' ? 41.2 : 25.0,
      grossMargin: ticker === 'DANGCEM' ? 58.2 : ticker === 'MTNN' ? 65.4 : 45.0,
      cashFlow: baseNetIncome * 1.3,
      debtToEquity: ticker === 'DANGCEM' ? 14.2 : ticker === 'MTNN' ? 28.4 : ticker === 'BUAFOODS' ? 8.6 : 15.0,
      roe: ticker === 'DANGCEM' ? 24.5 : ticker === 'MTNN' ? 32.1 : ticker === 'BUAFOODS' ? 28.6 : 18.0,
      roa: ticker === 'DANGCEM' ? 12.8 : ticker === 'MTNN' ? 10.4 : ticker === 'BUAFOODS' ? 15.2 : 9.5
    };
  }
}

export const financialsService = new FinancialsService();
