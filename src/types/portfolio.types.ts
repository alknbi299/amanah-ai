/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TransactionType = 'BUY' | 'SELL' | 'DIVIDEND' | 'BONUS_ISSUE' | 'RIGHTS_ISSUE' | 'STOCK_SPLIT';

export interface PortfolioTransaction {
  id: string;
  date: string;
  stockTicker: string;
  type: TransactionType;
  price: number;
  quantity: number;
  fees: number;
  notes?: string;
}

export interface Holding {
  stockTicker: string;
  units: number;
  averageCost: number;
  purchaseDate: string;
}

export interface WatchlistItem {
  stockTicker: string;
  notes?: string;
  priority: 'Low' | 'Medium' | 'High';
  targetBuyPrice: number;
  targetAllocation: number;
  reasonForWatching: string;
}

export interface InvestmentGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  category: 'portfolio_value' | 'monthly_dividend' | 'emergency_fund' | 'retirement' | 'custom';
  progressPercent: number;
}

export interface PortfolioStats {
  totalValue: number;
  totalCost: number;
  totalProfitLoss: number;
  totalProfitLossPercent: number;
  todayGainLoss: number;
  todayGainLossPercent: number;
  unrealisedGainLoss: number;
  unrealisedGainLossPercent: number;
  cashPosition: number;
  numberOfHoldings: number;
  diversificationScore: number;
  portfolioHealthScore: number;
  halalCompliancePercent: number; // % of portfolio in Halal assets
  weightedRecoveryScore: number;
  weightedConfidenceScore: number;
}

export interface PortfolioHealthMetrics {
  diversificationScore: number;
  diversificationLevel: 'Poor' | 'Moderate' | 'Good' | 'Excellent';
  sectorConcentration: number;
  sectorBalance: 'Needs Improvement' | 'Balanced' | 'Highly Optimized';
  largestHoldingPercent: number;
  portfolioRisk: 'Low' | 'Medium' | 'High';
  cashAllocationPercent: number;
  overallHealthScore: number;
}

