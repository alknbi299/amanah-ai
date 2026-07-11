/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useRecovery } from '../hooks/useRecovery';
import { 
  TrendingUp, ShieldCheck, Activity, Award, 
  CornerDownRight, AlertTriangle, ArrowUpRight, HelpCircle 
} from 'lucide-react';

export function RecoveryScoreCard() {
  const { stats, setSelectedStockId } = useRecovery();

  if (!stats) return null;

  const { averageScore, highestOpportunity, lowestOpportunity, stageDistribution } = stats;

  return (
    <div className="space-y-4">
      {/* 3-Column Highlights Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Metric 1: Average Score */}
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-2">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block">
              Platform Average Evidence Score
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold font-mono text-zinc-100">{averageScore}</span>
              <span className="text-xs text-zinc-500 font-sans">/ 100 max</span>
            </div>
          </div>
          <p className="text-[10px] text-zinc-400 mt-3 leading-relaxed">
            Overall evidence weight supporting asset recovery across monitored NGN classes.
          </p>
          <Activity className="absolute right-4 top-4 w-5 h-5 text-indigo-500/20" />
        </div>

        {/* Metric 2: Highest Recovery Opportunity */}
        <div 
          onClick={() => setSelectedStockId(highestOpportunity.stockId)}
          className="bg-zinc-900 hover:bg-zinc-850/75 border border-zinc-800 p-5 rounded-2xl flex flex-col justify-between cursor-pointer transition-all relative overflow-hidden group"
        >
          <div className="space-y-1">
            <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-emerald-400 shrink-0" />
              Primary Recovery Lead
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xl font-black font-mono text-zinc-100 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-850">
                {highestOpportunity.stockId}
              </span>
              <span className="text-xl font-bold font-mono text-emerald-400">
                {highestOpportunity.recoveryScore}%
              </span>
            </div>
          </div>
          <p className="text-[10px] text-zinc-400 mt-3 leading-relaxed group-hover:text-zinc-300 transition-colors flex items-center gap-1">
            <span>{highestOpportunity.recoveryStage} stage.</span>
            <span className="text-indigo-400 underline underline-offset-2">View Audit Trace</span>
          </p>
          <ArrowUpRight className="absolute right-4 top-4 w-4 h-4 text-zinc-600 group-hover:text-zinc-300 transition-colors" />
        </div>

        {/* Metric 3: Lowest Recovery Opportunity */}
        <div 
          onClick={() => setSelectedStockId(lowestOpportunity.stockId)}
          className="bg-zinc-900 hover:bg-zinc-850/75 border border-zinc-800 p-5 rounded-2xl flex flex-col justify-between cursor-pointer transition-all relative overflow-hidden group"
        >
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block">
              Lagging Evidence Trace
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xl font-black font-mono text-zinc-100 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-850">
                {lowestOpportunity.stockId}
              </span>
              <span className="text-xl font-bold font-mono text-zinc-400">
                {lowestOpportunity.recoveryScore}%
              </span>
            </div>
          </div>
          <p className="text-[10px] text-zinc-400 mt-3 leading-relaxed group-hover:text-zinc-300 transition-colors flex items-center gap-1">
            <span>{lowestOpportunity.recoveryStage} stage.</span>
            <span className="text-indigo-400 underline underline-offset-2">View Audit Trace</span>
          </p>
          <HelpCircle className="absolute right-4 top-4 w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
        </div>
      </div>

      {/* Distribution visual progress bars */}
      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-3 font-mono text-xs text-zinc-400">
        <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider block">
          Asset Recovery Stage Dispersion Index
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
          {Object.entries(stageDistribution).map(([stage, count]) => (
            <div key={stage} className="bg-zinc-950/50 border border-zinc-850/50 p-2 rounded-lg space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-wider block truncate">
                {stage}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-bold text-zinc-200">{count}</span>
                <span className="text-[10px] text-zinc-600">assets</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
