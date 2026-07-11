/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SignalScoreCard } from '../types/signals.types';
import { 
  PlusCircle, MinusCircle, HelpCircle, Activity, 
  TrendingUp, TrendingDown, RefreshCw, BarChart2, ShieldAlert
} from 'lucide-react';

interface SignalScoreCardPanelProps {
  scoreCard: SignalScoreCard;
  onClearFilters?: () => void;
  isFiltered?: boolean;
}

export function SignalScoreCardPanel({ scoreCard, onClearFilters, isFiltered }: SignalScoreCardPanelProps) {
  const getTrendIcon = (trend: 'Improving' | 'Stable' | 'Declining') => {
    switch (trend) {
      case 'Improving':
        return <TrendingUp className="w-4 h-4 text-emerald-400" />;
      case 'Declining':
        return <TrendingDown className="w-4 h-4 text-red-400" />;
      default:
        return <Activity className="w-4 h-4 text-zinc-400" />;
    }
  };

  const getTrendColor = (trend: 'Improving' | 'Stable' | 'Declining') => {
    switch (trend) {
      case 'Improving':
        return 'text-emerald-400';
      case 'Declining':
        return 'text-red-400';
      default:
        return 'text-zinc-400';
    }
  };

  return (
    <div className="space-y-4">
      {/* Upper Score Card Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Positive count */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Positive Signals</span>
            <span className="text-2xl font-bold font-mono text-emerald-400 block">
              {scoreCard.positiveCount}
            </span>
          </div>
          <PlusCircle className="w-4 h-4 text-emerald-500/80 mt-1" />
          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-emerald-950/20" />
        </div>

        {/* Negative count */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Negative Signals</span>
            <span className="text-2xl font-bold font-mono text-red-400 block">
              {scoreCard.negativeCount}
            </span>
          </div>
          <MinusCircle className="w-4 h-4 text-red-500/80 mt-1" />
          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-red-950/20" />
        </div>

        {/* Balance */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Net Balance</span>
            <span className={`text-2xl font-bold font-mono block ${scoreCard.signalBalance >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {scoreCard.signalBalance >= 0 ? '+' : ''}{scoreCard.signalBalance}
            </span>
          </div>
          <BarChart2 className="w-4 h-4 text-indigo-400 mt-1" />
          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-indigo-950/20" />
        </div>

        {/* Freshness */}
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start justify-between relative overflow-hidden">
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Signal Density</span>
            <span className="text-2xl font-bold font-mono text-zinc-100 block">
              {scoreCard.signalDensity} <span className="text-xs text-zinc-500 font-normal">Active</span>
            </span>
          </div>
          <Activity className="w-4 h-4 text-zinc-400 mt-1" />
          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-zinc-800/40" />
        </div>
      </div>

      {/* Advanced Quality & Stability Metrics */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
        {/* Avg Strength bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-zinc-500">
            <span>Average Strength</span>
            <span className="text-zinc-300">{scoreCard.averageStrengthScore}%</span>
          </div>
          <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-850">
            <div 
              className="h-full bg-emerald-500 rounded-full transition-all duration-500" 
              style={{ width: `${scoreCard.averageStrengthScore}%` }}
            />
          </div>
          <p className="text-[10px] text-zinc-500 normal-case font-sans">
            Mathematical weight density across current signals pool.
          </p>
        </div>

        {/* Avg Confidence bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-zinc-500">
            <span>Confidence Index</span>
            <span className="text-zinc-300">{scoreCard.averageConfidenceScore}%</span>
          </div>
          <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-850">
            <div 
              className="h-full bg-indigo-500 rounded-full transition-all duration-500" 
              style={{ width: `${scoreCard.averageConfidenceScore}%` }}
            />
          </div>
          <p className="text-[10px] text-zinc-500 normal-case font-sans">
            Weighted certainty based on audit source credibility rating.
          </p>
        </div>

        {/* Trend & Freshness info */}
        <div className="space-y-2 font-sans">
          <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-zinc-500 font-mono">
            <span>Stability & Trend</span>
            <span className={`flex items-center gap-1 font-bold ${getTrendColor(scoreCard.trendDirection)}`}>
              {getTrendIcon(scoreCard.trendDirection)}
              {scoreCard.trendDirection}
            </span>
          </div>
          <div className="flex items-center gap-2 bg-zinc-950 px-3 py-1.5 rounded-lg border border-zinc-850 text-zinc-400 text-xs font-mono">
            <RefreshCw className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="truncate">{scoreCard.signalFreshness}</span>
          </div>
        </div>
      </div>

      {isFiltered && onClearFilters && (
        <div className="flex items-center justify-between bg-indigo-950/25 border border-indigo-900/35 p-3 rounded-lg text-xs">
          <span className="text-indigo-300">
            Filters are active. Showing calculations based on your selected telemetry segments.
          </span>
          <button 
            onClick={onClearFilters} 
            className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 underline underline-offset-2"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
