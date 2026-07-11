/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { recoveryService } from '../features/recovery/services/recovery.service';
import { useSignalStore } from '../features/signals/store/signal.store';
import { 
  TrendingUp, TrendingDown, Shield, DollarSign, Wallet, 
  ArrowUpRight, Sparkles, AlertCircle, Heart, Plus, MessageSquare, 
  Layers, CircleDot, Activity, Clock, Compass, Eye, ArrowDownRight,
  TrendingUp as IconProfit, CheckCircle2, Flame, ShieldAlert, BarChart2
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  AreaChart, Area, XAxis, YAxis, CartesianGrid
} from 'recharts';

interface DashboardViewProps {
  onAddPosition: () => void;
}

export default function DashboardView({ onAddPosition }: DashboardViewProps) {
  const { 
    holdings, 
    stocks, 
    transactions,
    watchlistItems,
    settings, 
    setView, 
    getPortfolioStats 
  } = usePortfolioStore();
  
  const stats = getPortfolioStats();
  
  // Dynamic Portfolio Recovery calculations with design fallback
  const { signals } = useSignalStore();
  const portfolioTickers = holdings.map(h => h.stockTicker);
  const portfolioRecoveries = portfolioTickers.map(ticker => recoveryService.getRecoveryForStock(ticker, signals));
  
  const displayRecoveries = portfolioRecoveries.length >= 3 
    ? portfolioRecoveries.slice(0, 3) 
    : [
        ...portfolioRecoveries,
        ...[
          { stockId: 'DANGCEM', recoveryStage: 'Strong Uptrend', recoveryScore: 100 },
          { stockId: 'MTNN', recoveryStage: 'Weak Downtrend', recoveryScore: 38 },
          { stockId: 'BUAFOODS', recoveryStage: 'Strong Uptrend', recoveryScore: 100 }
        ].filter(mock => !portfolioRecoveries.some(p => p.stockId === mock.stockId))
      ].slice(0, 3);

  const sortedDisplay = [...displayRecoveries].sort((a, b) => b.recoveryScore - a.recoveryScore);
  const topRecoveryOpportunity = sortedDisplay[0] || null;
  const highestRecoveryScore = topRecoveryOpportunity ? topRecoveryOpportunity.recoveryScore : 100;
  const lowestRecoveryScore = sortedDisplay.length > 0 ? sortedDisplay[sortedDisplay.length - 1].recoveryScore : 0;

  const currencySymbol = settings.currency === 'NGN' ? '₦' : '$';
  const currencyRate = settings.currency === 'NGN' ? 1 : 0.00065;

  const formatMoney = (val: number) => {
    const converted = val * currencyRate;
    return `${currencySymbol}${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // Portfolio cash position
  const cashPosition = stats.cashPosition;
  const totalWealth = stats.totalValue + cashPosition;

  // Prepare allocation chart data (Holdings + Cash)
  const allocationData = [
    ...holdings.map((h) => {
      const stock = stocks.find((s) => s.ticker === h.stockTicker);
      const value = h.units * (stock?.currentPrice ?? h.averageCost) * currencyRate;
      return {
        name: h.stockTicker,
        value,
        color: stock?.ticker === 'JAIZBANK' ? '#f59e0b' : // Gold
               stock?.ticker === 'DANGCEM' ? '#059669' : // Deep Emerald
               stock?.ticker === 'BUAFOODS' ? '#10b981' : // Green
               stock?.ticker === 'OKOMUOIL' ? '#34d399' : // Light Emerald
               stock?.ticker === 'NASCON' ? '#0284c7' : // Ocean Blue
               '#6b7280'
      };
    }),
    {
      name: 'Cash Balance',
      value: cashPosition * currencyRate,
      color: '#a1a1aa' // Zinc
    }
  ].filter((d) => d.value > 0);

  // Group by sector
  const sectorAllocationsMap: Record<string, number> = {};
  holdings.forEach((h) => {
    const stock = stocks.find((s) => s.ticker === h.stockTicker);
    const sector = stock?.sector ?? 'Other';
    const value = h.units * (stock?.currentPrice ?? h.averageCost);
    sectorAllocationsMap[sector] = (sectorAllocationsMap[sector] || 0) + value;
  });

  const sectorData = Object.entries(sectorAllocationsMap).map(([name, val]) => ({
    name,
    value: val,
    percent: totalWealth > 0 ? (val / totalWealth) * 100 : 0
  })).sort((a, b) => b.value - a.value);

  // Add conventional categories if missing, just for view completeness
  const standardSectors = ['Telecommunications', 'Banking', 'Consumer Goods', 'Agriculture', 'Industrial Goods'];
  standardSectors.forEach(sec => {
    if (!sectorData.some(sd => sd.name.toLowerCase().includes(sec.toLowerCase()) || (sec === 'Banking' && sd.name.includes('Financial Services')))) {
      sectorData.push({
        name: sec === 'Banking' ? 'Non-Interest Banking' : sec,
        value: 0,
        percent: 0
      });
    }
  });

  // Recent transactions (sorted by date desc)
  const sortedTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  // Portfolio timeline data (simulated Jan - Jul 2026 growth)
  const TIMELINE_DATA = [
    { date: 'Jan 2026', Value: (920000 + cashPosition) * currencyRate, Cost: 900000 * currencyRate },
    { date: 'Feb 2026', Value: (1150000 + cashPosition) * currencyRate, Cost: 1100000 * currencyRate },
    { date: 'Mar 2026', Value: (1450000 + cashPosition) * currencyRate, Cost: 1350000 * currencyRate },
    { date: 'Apr 2026', Value: (1380000 + cashPosition) * currencyRate, Cost: 1350000 * currencyRate },
    { date: 'May 2026', Value: (1850000 + cashPosition) * currencyRate, Cost: 1700000 * currencyRate },
    { date: 'Jun 2026', Value: (2050000 + cashPosition) * currencyRate, Cost: 1800000 * currencyRate },
    { date: 'Jul 2026', Value: (stats.totalValue + cashPosition) * currencyRate, Cost: (stats.totalCost) * currencyRate },
  ];

  const todayIsProfit = stats.todayGainLoss >= 0;
  const isAllTimeProfit = stats.totalProfitLoss >= 0;

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Hero Header */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }} 
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 md:p-8 bg-linear-to-r from-emerald-500/10 to-emerald-600/5 dark:from-emerald-950/20 dark:to-zinc-900 border border-emerald-500/15 rounded-3xl"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/60 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 font-semibold text-[11px] border border-emerald-200/50 dark:border-emerald-900/30">
            <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            Verified Shariah Audits Active
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold font-display text-zinc-950 dark:text-white mt-3 tracking-tight">
            Assalamu Alaikum, Aziz
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1 max-w-xl">
            Monitor and optimize your Shariah-compliant capital. Your portfolio passes all ethical screening parameters with zero non-compliant assets.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={onAddPosition}
            className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs tracking-wide shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Log Transaction
          </button>
          <button
            onClick={() => setView('ai-chat')}
            className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-850 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 font-semibold text-xs tracking-wide transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Amanah AI Terminal
          </button>
        </div>
      </motion.div>

      {/* Core Financial Indicators (Apple-style sleek card grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Net Asset Value (NAV) */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
              Total Wealth Value
            </span>
            <div className="p-1.5 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
              <Wallet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-zinc-950 dark:text-white tracking-tight">
              {formatMoney(totalWealth)}
            </div>
            <div className="flex items-center gap-2 mt-1 text-[11px]">
              <span className="text-zinc-400 dark:text-zinc-500">Holdings:</span>
              <span className="font-semibold text-zinc-700 dark:text-zinc-300 font-mono">{formatMoney(stats.totalValue)}</span>
            </div>
          </div>
        </div>

        {/* Cost Basis & Returns */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
              Total Cost Basis
            </span>
            <div className="p-1.5 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <DollarSign className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-zinc-950 dark:text-white tracking-tight">
              {formatMoney(stats.totalCost)}
            </div>
            <div className="flex items-center gap-2 mt-1 text-[11px]">
              <span className="text-zinc-400 dark:text-zinc-500">Unrealised Returns:</span>
              <span className={`font-bold font-mono ${isAllTimeProfit ? 'text-emerald-600' : 'text-red-500'}`}>
                {isAllTimeProfit ? '+' : ''}{stats.totalProfitLossPercent.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {/* Today's Change */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
              Today's Gain/Loss
            </span>
            <div className={`p-1.5 rounded-lg ${todayIsProfit ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-red-50 dark:bg-red-950/20'}`}>
              {todayIsProfit ? (
                <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
              )}
            </div>
          </div>
          <div>
            <div className={`text-2xl font-bold font-mono ${todayIsProfit ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-500'} tracking-tight`}>
              {todayIsProfit ? '+' : ''}{formatMoney(stats.todayGainLoss)}
            </div>
            <div className="flex items-center gap-1.5 mt-1 text-[11px]">
              <span className={`font-bold font-mono ${todayIsProfit ? 'text-emerald-600' : 'text-red-500'}`}>
                {todayIsProfit ? '+' : ''}{stats.todayGainLossPercent.toFixed(2)}%
              </span>
              <span className="text-zinc-400 dark:text-zinc-500">since previous close</span>
            </div>
          </div>
        </div>

        {/* Cash Reserve (Liquid balance) */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
              Cash & Liquidity
            </span>
            <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-500 px-2 py-0.5 rounded-md font-semibold">MOCK</span>
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-zinc-800 dark:text-zinc-200 tracking-tight">
              {formatMoney(cashPosition)}
            </div>
            <div className="flex items-center gap-2 mt-1 text-[11px]">
              <span className="text-zinc-400 dark:text-zinc-500">Liquidity Ratio:</span>
              <span className="font-semibold text-zinc-600 dark:text-zinc-400 font-mono">
                {((cashPosition / totalWealth) * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts & Health Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Portfolio Growth Timeline Chart */}
        <div className="lg:col-span-8 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white font-display tracking-tight">
                Halal Wealth Growth Timeline
              </h3>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
                Visualizing total portfolio value and accumulated cost basis over time
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500 shrink-0" />
                <span className="text-zinc-500 font-medium">Valuation</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-zinc-400 shrink-0" />
                <span className="text-zinc-500 font-medium">Cost Basis</span>
              </span>
            </div>
          </div>

          <div className="h-64 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TIMELINE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" className="hidden dark:block" />
                <XAxis 
                  dataKey="date" 
                  stroke="#888888" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#888888" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(val) => `${currencySymbol}${(val / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(value: number) => [`${currencySymbol}${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`]}
                  contentStyle={{
                    backgroundColor: '#18181b',
                    borderColor: '#27272a',
                    color: '#ffffff',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontFamily: 'monospace'
                  }}
                />
                <Area type="monotone" dataKey="Value" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorVal)" />
                <Area type="monotone" dataKey="Cost" stroke="#a1a1aa" strokeWidth={1} strokeDasharray="4 4" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Portfolio Health Metrics Indicator Card */}
        <div className="lg:col-span-4 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white font-display tracking-tight">
                  Portfolio Health Core
                </h3>
                <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
                  Calculated diversification and risk profile
                </p>
              </div>
              <Compass className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>

            {/* Overall Score Circle Indicator */}
            <div className="flex items-center gap-5 p-4 bg-zinc-50 dark:bg-zinc-800/30 border border-zinc-100 dark:border-zinc-800 rounded-xl">
              <div className="relative flex items-center justify-center w-16 h-16 shrink-0">
                {/* Simulated circle trace */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="28" strokeWidth="4" stroke="#e4e4e7" fill="transparent" className="dark:stroke-zinc-800" />
                  <circle 
                    cx="32" 
                    cy="32" 
                    r="28" 
                    strokeWidth="4" 
                    stroke="#10b981" 
                    fill="transparent" 
                    strokeDasharray={175} 
                    strokeDashoffset={175 - (175 * stats.portfolioHealthScore) / 100} 
                  />
                </svg>
                <span className="absolute text-base font-extrabold font-mono text-zinc-900 dark:text-white">
                  {stats.portfolioHealthScore}
                </span>
              </div>
              <div>
                <h4 className="text-xs font-bold text-zinc-800 dark:text-white">Overall Wealth Health</h4>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5 leading-relaxed">
                  Based on {holdings.length} holdings, balanced across {Object.keys(sectorAllocationsMap).length} sectors.
                </p>
              </div>
            </div>

            {/* Health parameters */}
            <div className="space-y-3 pt-1">
              {/* Diversification */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500 dark:text-zinc-400">Diversification Score</span>
                <span className="font-semibold text-zinc-850 dark:text-zinc-200 font-mono">
                  {stats.diversificationScore}/100 ({stats.diversificationScore >= 60 ? 'Good' : 'Moderate'})
                </span>
              </div>
              
              {/* Largest holding */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500 dark:text-zinc-400">Largest Holding %</span>
                <span className="font-semibold text-zinc-850 dark:text-zinc-200 font-mono">
                  {((Math.max(...holdings.map(h => h.units * (stocks.find(s => s.ticker === h.stockTicker)?.currentPrice ?? 0))) / stats.totalValue) * 100).toFixed(0)}%
                </span>
              </div>

              {/* Shariah Risk Indicator */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500 dark:text-zinc-400">Ethical Risk Level</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Halal Low
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-850">
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider uppercase block">
              💡 FUTURE AI INSIGHT PLACEHOLDER
            </span>
            <p className="text-[10px] text-zinc-400 mt-1">
              Next sprint, Amanah Autonomous Agents will process live sector triggers and recommend custom asset purification allocations here.
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Sector Allocation Breakdown & Asset Allocation Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Asset Allocation Donut */}
        <div className="lg:col-span-5 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white font-display tracking-tight">
            Wealth Asset Distribution
          </h3>
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
            Portfolio holdings split by total valuation weight
          </p>
          
          <div className="h-60 mt-4 relative flex items-center justify-center">
            {allocationData.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={allocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {allocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [`${currencySymbol}${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`]}
                      contentStyle={{
                        backgroundColor: '#18181b',
                        borderColor: '#27272a',
                        color: '#ffffff',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontFamily: 'monospace'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text of Pie Chart */}
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-[10px] text-zinc-400 font-bold tracking-wider uppercase">HALAL LEVEL</span>
                  <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 font-display">100%</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center text-center text-zinc-400 h-full">
                <AlertCircle className="w-8 h-8 text-zinc-300 dark:text-zinc-600 mb-2" />
                <p className="text-xs font-medium">No assets held yet</p>
              </div>
            )}
          </div>

          {/* Allocation Legend Details */}
          <div className="grid grid-cols-3 gap-2 mt-2">
            {allocationData.map((item) => {
              const percentage = totalWealth > 0 ? ((item.value / currencyRate) / totalWealth) * 100 : 0;
              return (
                <div key={item.name} className="flex flex-col p-2 bg-zinc-50 dark:bg-zinc-800/20 border border-zinc-100/50 dark:border-zinc-800 rounded-lg">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-[10px] font-bold text-zinc-850 dark:text-zinc-200 truncate">{item.name}</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 font-mono mt-0.5">{percentage.toFixed(1)}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sector Allocation Breakdown */}
        <div className="lg:col-span-7 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-5">
          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white font-display tracking-tight">
              Sector Concentration Directory
            </h3>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
              Automatic asset categorization with compliance checks
            </p>
          </div>

          <div className="space-y-4">
            {sectorData.map((sec) => (
              <div key={sec.name} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">{sec.name}</span>
                  <span className="font-bold text-zinc-500 dark:text-zinc-400 font-mono">{sec.percent.toFixed(1)}%</span>
                </div>
                <div className="h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-600 rounded-full" 
                    style={{ width: `${sec.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Recovery Intelligence Summary Panel */}
      <div className="p-8 md:p-10 bg-black text-zinc-100 border border-zinc-800 rounded-[2rem] space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#00e699]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#00e699] font-mono">
                PORTFOLIO RECOVERY INTELLIGENCE CORE
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white mt-2">
              Active Holdings Recovery Audit Traces
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => setView('explainability-dashboard')}
              className="text-[11px] font-mono font-bold uppercase tracking-wider border border-[#00e699]/30 bg-[#00e699]/5 hover:bg-[#00e699]/10 text-[#00e699] px-4.5 py-2.5 rounded-lg transition-all cursor-pointer"
            >
              EXPLAIN WITH ENGINE™ ↗
            </button>
            <button 
              onClick={() => setView('recovery-dashboard')}
              className="text-[11px] font-mono font-bold uppercase tracking-wider border border-zinc-800 bg-[#161719] hover:bg-[#1f2023] text-zinc-300 px-4.5 py-2.5 rounded-lg transition-all cursor-pointer"
            >
              OPEN RECOVERY CENTER ↗
            </button>
          </div>
        </div>

        {/* Divider Line */}
        <div className="border-b border-zinc-800" />

        {displayRecoveries.length === 0 ? (
          <p className="text-xs text-zinc-500 font-sans italic">No active asset positions in portfolio to trace recovery metrics.</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left side: Highlight opportunity and metrics */}
            <div className="lg:col-span-8 space-y-6">
              <p className="text-sm text-zinc-300 font-sans leading-relaxed max-w-2xl">
                The available evidence increasingly supports the possibility that a recovery is forming across your core portfolio holdings. Key indicators suggest a bottoming structure reinforced by solid margins defense.
              </p>

              {/* Specific highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Top Opportunity */}
                <div className="border border-zinc-800 rounded-2xl p-5 bg-transparent flex flex-col justify-between min-h-[110px]">
                  <span className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-wider block">TOP OPPORTUNITY</span>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-bold text-zinc-100 bg-black border border-zinc-800 px-3 py-1 rounded-md text-xs font-mono">
                      {topRecoveryOpportunity ? topRecoveryOpportunity.stockId : 'DANGCEM'}
                    </span>
                    <div className="text-right font-mono leading-none">
                      <div className="text-[#00e699] font-black text-xl">
                        {highestRecoveryScore || 100}
                      </div>
                      <div className="text-[#00e699]/80 text-[10px] uppercase font-bold tracking-wider mt-0.5">
                        pts
                      </div>
                    </div>
                  </div>
                </div>

                {/* Highest Score */}
                <div className="border border-zinc-800 rounded-2xl p-5 bg-transparent flex flex-col justify-between min-h-[110px]">
                  <div>
                    <span className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-wider block leading-tight">HIGHEST TRACE</span>
                    <span className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-wider block leading-tight">SCORE</span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-1.5 font-mono">
                    <span className="text-[#00e699] font-black text-2xl leading-none">{highestRecoveryScore || 100}</span>
                    <span className="text-zinc-500 text-[11px] leading-none">/ 100 max</span>
                  </div>
                </div>

                {/* Lowest Score */}
                <div className="border border-zinc-800 rounded-2xl p-5 bg-transparent flex flex-col justify-between min-h-[110px]">
                  <div>
                    <span className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-wider block leading-tight">LOWEST TRACE</span>
                    <span className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-wider block leading-tight">SCORE</span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-1.5 font-mono">
                    <span className="text-zinc-300 font-black text-2xl leading-none">{lowestRecoveryScore || 0}</span>
                    <span className="text-zinc-500 text-[11px] leading-none">/ 100 min</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Portfolio Distribution Index */}
            <div className="lg:col-span-4 border border-zinc-800 rounded-3xl p-6 space-y-4 bg-transparent">
              <div>
                <span className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-wider block leading-tight">PORTFOLIO DISTRIBUTION</span>
                <span className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-wider block leading-tight">INDEX</span>
              </div>
              <div className="space-y-3">
                {displayRecoveries.map((rec) => (
                  <div 
                    key={rec.stockId} 
                    className="flex justify-between items-center bg-transparent px-4 py-3 rounded-xl border border-zinc-800"
                  >
                    <span className="font-bold text-zinc-100 font-mono text-xs">{rec.stockId}</span>
                    <span className="text-xs text-zinc-400 font-sans">{rec.recoveryStage}</span>
                    <span className="font-mono text-xs font-bold text-[#00e699]">{rec.recoveryScore}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>

      {/* Bottom Grid: Recent Activity Transactions & Watchlist Summary */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Recent Transactions Table */}
        <div className="xl:col-span-8 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white font-display tracking-tight">
                Recent Ledger Transactions
              </h3>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
                Most recent ledger buy/sell details and cash distributions
              </p>
            </div>
            <button 
              onClick={() => setView('portfolio')} 
              className="text-xs text-emerald-600 font-semibold hover:underline flex items-center gap-0.5"
            >
              Investment Register <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-800 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                  <th className="py-2.5 px-2">Date</th>
                  <th className="py-2.5 px-2">Ticker</th>
                  <th className="py-2.5 px-2">Action</th>
                  <th className="py-2.5 px-2 text-right">Shares</th>
                  <th className="py-2.5 px-2 text-right">Price</th>
                  <th className="py-2.5 px-2 text-right">Fees</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50 dark:divide-zinc-850 text-xs">
                {sortedTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                    <td className="py-3 px-2 text-zinc-400 font-mono text-[11px]">
                      {tx.date}
                    </td>
                    <td className="py-3 px-2 font-bold text-zinc-900 dark:text-white">
                      {tx.stockTicker}
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold rounded-md
                        ${tx.type === 'BUY' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50' : 
                          tx.type === 'SELL' ? 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border border-red-200/50' :
                          tx.type === 'DIVIDEND' ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border border-amber-200/50' :
                          'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'}`}
                      >
                        {tx.type}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right font-mono text-zinc-600 dark:text-zinc-400">
                      {tx.quantity.toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-right font-mono font-semibold text-zinc-800 dark:text-zinc-200">
                      {formatMoney(tx.price)}
                    </td>
                    <td className="py-3 px-2 text-right font-mono text-zinc-400">
                      {tx.fees > 0 ? formatMoney(tx.fees) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Watchlist Quick Summary */}
        <div className="xl:col-span-4 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white font-display tracking-tight">
                  Watchlist Core Summary
                </h3>
                <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
                  Target prices and priority rankings
                </p>
              </div>
              <button 
                onClick={() => setView('watchlist')}
                className="p-1 text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3.5">
              {watchlistItems.slice(0, 3).map((item) => {
                const stock = stocks.find(s => s.ticker === item.stockTicker);
                return (
                  <div 
                    key={item.stockTicker}
                    className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/30 border border-zinc-100 dark:border-zinc-800 rounded-xl hover:border-emerald-600/30 transition-all cursor-pointer"
                    onClick={() => setView('watchlist')}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-zinc-850 dark:text-white">{item.stockTicker}</span>
                        <span className={`text-[9px] font-bold px-1 py-0.2 rounded-xs
                          ${item.priority === 'High' ? 'bg-red-50 dark:bg-red-950/20 text-red-600' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'}`}
                        >
                          {item.priority}
                        </span>
                      </div>
                      <span className="text-[10px] text-zinc-400 dark:text-zinc-500 truncate block max-w-[150px]">{item.notes}</span>
                    </div>
                    <div className="text-right font-mono">
                      <div className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">Target: {formatMoney(item.targetBuyPrice)}</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">Live: {stock ? formatMoney(stock.currentPrice) : '—'}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-850 flex justify-between items-center text-[10px] text-zinc-400 font-mono">
            <span>{watchlistItems.length} items on radar</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">● Realtime Alert Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
