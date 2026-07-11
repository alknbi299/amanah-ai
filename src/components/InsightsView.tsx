/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { 
  TrendingUp, TrendingDown, Shield, DollarSign, Wallet, 
  ArrowUpRight, Sparkles, AlertCircle, Award, Compass, PieChart, CheckCircle2,
  Bookmark, Briefcase, ThumbsUp, ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';

export default function InsightsView() {
  const { holdings, stocks, settings, setView, getPortfolioStats } = usePortfolioStore();
  const stats = getPortfolioStats();

  const currencySymbol = settings.currency === 'NGN' ? '₦' : '$';
  const currencyRate = settings.currency === 'NGN' ? 1 : 0.00065;

  const formatMoney = (val: number) => {
    const converted = val * currencyRate;
    return `${currencySymbol}${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // Perform custom analytical calculations
  let largestPositionTicker = '—';
  let largestPositionValue = 0;
  
  let mostProfitableTicker = '—';
  let mostProfitableValue = -Infinity;
  
  let largestLossTicker = '—';
  let largestLossValue = Infinity;

  // Sector stats
  const sectorWeights: Record<string, number> = {};

  holdings.forEach((h) => {
    const stock = stocks.find((s) => s.ticker === h.stockTicker);
    if (!stock) return;

    const value = h.units * stock.currentPrice;
    const cost = h.units * h.averageCost;
    const pl = value - cost;

    // Largest Position
    if (value > largestPositionValue) {
      largestPositionValue = value;
      largestPositionTicker = h.stockTicker;
    }

    // Most Profitable
    if (pl > mostProfitableValue) {
      mostProfitableValue = pl;
      mostProfitableTicker = h.stockTicker;
    }

    // Largest Loss
    if (pl < largestLossValue) {
      largestLossValue = pl;
      largestLossTicker = h.stockTicker;
    }

    // Sector Weights
    const sector = stock.sector || 'Other';
    sectorWeights[sector] = (sectorWeights[sector] || 0) + value;
  });

  // Safe checks for profitability boundaries
  if (mostProfitableValue === -Infinity || mostProfitableValue < 0) {
    mostProfitableTicker = '—';
    mostProfitableValue = 0;
  }
  if (largestLossValue === Infinity || largestLossValue >= 0) {
    largestLossTicker = '—';
    largestLossValue = 0;
  }

  // Find most and least diversified sectors
  const sortedSectors = Object.entries(sectorWeights).sort((a, b) => b[1] - a[1]);
  const mostDiversifiedSector = sortedSectors[0]?.[0] || '—';
  const leastDiversifiedSector = sortedSectors[sortedSectors.length - 1]?.[0] || '—';

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-150 dark:border-zinc-800 pb-5">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold font-display text-zinc-950 dark:text-white tracking-tight">
            Wealth & Portfolio Insights
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
            Calculated holding balances, sector diversification audits, and mock upcoming AI engine modules
          </p>
        </div>
      </div>

      {/* Grid: Big metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Largest Position */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
              Largest Position Allocation
            </span>
            <span className="p-1.5 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
              <Briefcase className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-zinc-950 dark:text-white tracking-tight">
              {largestPositionTicker}
            </div>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
              Value: <span className="font-semibold text-zinc-700 dark:text-zinc-300 font-mono">{formatMoney(largestPositionValue)}</span>
            </p>
          </div>
        </div>

        {/* Most Profitable */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
              Most Profitable Asset
            </span>
            <span className="p-1.5 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
              <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400 tracking-tight">
              {mostProfitableTicker}
            </div>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
              Gain: <span className="font-semibold text-emerald-600 font-mono">+{formatMoney(mostProfitableValue)}</span>
            </p>
          </div>
        </div>

        {/* Greatest Drawdown */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
              Greatest Holding Drawdown
            </span>
            <span className="p-1.5 bg-red-50 dark:bg-red-950/20 rounded-lg">
              <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-zinc-800 dark:text-zinc-300 tracking-tight">
              {largestLossTicker === '—' ? 'None' : largestLossTicker}
            </div>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
              Loss: <span className="font-semibold text-red-500 font-mono">{largestLossValue === 0 ? '₦0.00' : formatMoney(largestLossValue)}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Sector analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Most Concentrated Sector */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <PieChart className="w-4.5 h-4.5 text-zinc-500" />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 font-display">
              Highest Weighted Sector
            </h4>
          </div>
          <div>
            <div className="text-xl font-bold text-zinc-950 dark:text-white">
              {mostDiversifiedSector}
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Total capital exposure: <span className="font-mono text-zinc-700 dark:text-zinc-300 font-bold">{formatMoney(sectorWeights[mostDiversifiedSector] || 0)}</span>
            </p>
          </div>
        </div>

        {/* Least Concentrated Sector */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <Compass className="w-4.5 h-4.5 text-zinc-500" />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 font-display">
              Lowest Weighted Sector
            </h4>
          </div>
          <div>
            <div className="text-xl font-bold text-zinc-950 dark:text-white">
              {leastDiversifiedSector === mostDiversifiedSector ? '—' : leastDiversifiedSector}
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Total capital exposure: <span className="font-mono text-zinc-700 dark:text-zinc-300 font-bold">{formatMoney(sectorWeights[leastDiversifiedSector] || 0)}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Large Future AI Insights Panel */}
      <div className="p-8 bg-linear-to-r from-emerald-500/10 to-emerald-600/5 dark:from-emerald-950/20 dark:to-zinc-900 border border-emerald-500/20 rounded-3xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] bg-emerald-100/60 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Roadmap V1.5
            </span>
            <h3 className="text-lg font-bold font-display text-zinc-950 dark:text-white tracking-tight pt-2">
              Amanah Committee Autonomous Insights
            </h3>
          </div>
          <Sparkles className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-zinc-500 leading-relaxed">
          <div className="space-y-2 p-4 bg-white/40 dark:bg-zinc-950/30 border border-zinc-150/40 dark:border-zinc-800 rounded-xl">
            <h4 className="font-bold text-zinc-900 dark:text-white">Active Shariah Arbitrage Alerter</h4>
            <p className="text-[11px] text-zinc-400">
              Future releases will scan global Islamic investment funds on parallel feeds to flag and alert you regarding potential purification arbitrage opportunities across primary regional market boards.
            </p>
          </div>

          <div className="space-y-2 p-4 bg-white/40 dark:bg-zinc-950/30 border border-zinc-150/40 dark:border-zinc-800 rounded-xl">
            <h4 className="font-bold text-zinc-900 dark:text-white">Tailwind Catalyst Estimator</h4>
            <p className="text-[11px] text-zinc-400">
              Autonomous sub-agents will ingest legislative energy filings, government infrastructure announcements, and macro rate fluctuations to provide risk score updates automatically.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-between items-center text-[11px] text-zinc-400">
          <span>Multi-Agent Engine V1.5 standby</span>
          <span className="flex items-center gap-1.5 font-bold text-emerald-600">
            <CheckCircle2 className="w-4 h-4" /> Committee Readiness Checked
          </span>
        </div>
      </div>
    </div>
  );
}
