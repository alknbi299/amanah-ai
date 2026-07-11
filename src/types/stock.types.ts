/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HalalStatus, RecommendationType, SentimentType } from './market.types';
import { NewsItem } from './news.types';

export interface ShariahComplianceDetails {
  primaryActivity: string;
  debtToEquityRatio: number; // Shariah ceiling is typically 33%
  interestIncomeRatio: number; // Shariah ceiling is typically 5%
  cashAndInterestReceivablesRatio: number; // Shariah ceiling is typically 33%
  lastAuditDate: string;
}

export interface HistoricalSignal {
  date: string;
  type: 'BUY' | 'HOLD' | 'SELL' | 'REBALANCE';
  price: number;
  reason: string;
}

export interface DividendHistoryItem {
  id: string;
  exDate: string;
  paymentDate: string;
  amount: number;
  yieldPercent: number;
  growthPercent?: number;
  type: 'Interim' | 'Final' | 'Special';
}

export interface CorporateAction {
  id: string;
  date: string;
  type: 'Dividend' | 'Bonus Issue' | 'Rights Issue' | 'Stock Split' | 'Share Buyback' | 'Board Changes' | 'CEO Changes' | 'AGM' | 'Secondary Listing';
  title: string;
  description: string;
}

export interface HistoricalPricePoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface QuarterlyReport {
  period: string; // e.g., "Q1 2026", "Q2 2026"
  revenue: number;
  netIncome: number;
  operatingMargin: number;
  grossMargin: number;
  eps: number;
  cashFlow: number;
  revenueGrowthPercent?: number;
  netIncomeGrowthPercent?: number;
}

export interface AnnualReport {
  year: string; // e.g., "2025", "2024"
  revenue: number;
  netIncome: number;
  eps: number;
  totalAssets: number;
  totalLiabilities: number;
  operatingCashFlow: number;
  dividendPerShare: number;
  auditOpinion: string;
}

export interface HistoricalEarningsItem {
  period: string;
  epsEstimate: number;
  epsActual: number;
  revenueEstimate: number;
  revenueActual: number;
}

export interface Stock {
  ticker: string;
  name: string;
  sector: string;
  industry: string;
  halalStatus: HalalStatus;
  halalReason: string;
  currentPrice: number;
  prevClose: number;
  change: number;
  changePercent: number;
  currency: 'NGN' | 'USD';
  volume: number;
  marketCap: number;
  dividendYield: number;
  peRatio: number;
  description: string;
  
  // Expanded Database Metrics
  logo?: string;
  isin?: string;
  outstandingShares?: number;
  fiftyTwoWeekHigh?: number;
  fiftyTwoWeekLow?: number;
  openPrice?: number;
  closePrice?: number;
  dailyHigh?: number;
  dailyLow?: number;
  avgVolume?: number;
  eps?: number;
  bookValue?: number;
  priceToBook?: number;
  roe?: number;
  roa?: number;
  debtToEquity?: number;
  revenue?: number;
  netIncome?: number;
  operatingMargin?: number;
  grossMargin?: number;
  cashFlow?: number;
  
  quarterlyReports?: QuarterlyReport[];
  annualReports?: AnnualReport[];
  corporateActions?: CorporateAction[];
  news?: NewsItem[];
  historicalPrices?: HistoricalPricePoint[];
  historicalDividends?: DividendHistoryItem[];
  historicalEarnings?: HistoricalEarningsItem[];
  riskFactors?: string[];
  investmentThesis?: string;

  // Future Architecture Metrics
  recoveryScore?: number; // 0-100
  confidenceScore?: number; // 0-100
  catalystScore?: number; // 0-100
  technicalScore?: number; // 0-100
  fundamentalScore?: number; // 0-100
  valuationScore?: number; // 0-100
  recommendation?: RecommendationType;
  aiRecommendationReason?: string;
  sentiment?: SentimentType;
  historicalSignals?: HistoricalSignal[];
  shariahComplianceDetails?: ShariahComplianceDetails;
}
