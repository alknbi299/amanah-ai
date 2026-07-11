/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, TrendingUp, ShieldCheck, PieChart, ArrowUpRight, Scale } from 'lucide-react';
import { PortfolioImpactMetrics } from '../types/decision.types';

interface PortfolioImpactCardProps {
  metrics: PortfolioImpactMetrics;
  ticker: string;
}

export const PortfolioImpactCard: React.FC<PortfolioImpactCardProps> = ({ metrics, ticker }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm space-y-5">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <PieChart className="w-5 h-5 text-indigo-400" />
          <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
            Simulated Portfolio Impact Model
          </h4>
        </div>
        <p className="text-xs text-zinc-400">
          How executing this recommendation affects the client portfolio balance and compliance risk thresholds.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Concentration Impact */}
        <div className="p-3.5 bg-zinc-950 rounded-lg border border-zinc-850 flex gap-3 items-start">
          <div className="p-2 bg-indigo-950/40 text-indigo-400 rounded-lg border border-indigo-900/40 shrink-0">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block">Concentration Vector</span>
            <span className="text-sm font-medium text-zinc-200 block mt-0.5">{metrics.concentrationImpact}</span>
          </div>
        </div>

        {/* Diversification Impact */}
        <div className="p-3.5 bg-zinc-950 rounded-lg border border-zinc-850 flex gap-3 items-start">
          <div className="p-2 bg-emerald-950/40 text-emerald-400 rounded-lg border border-emerald-900/40 shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block">Diversification Effect</span>
            <span className="text-sm font-medium text-zinc-200 block mt-0.5">{metrics.diversificationImpact}</span>
          </div>
        </div>

        {/* Sector Exposure Change */}
        <div className="p-3.5 bg-zinc-950 rounded-lg border border-zinc-850 flex gap-3 items-start">
          <div className="p-2 bg-blue-950/40 text-blue-400 rounded-lg border border-blue-900/40 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block">Sector Shifting</span>
            <span className="text-sm font-medium text-zinc-200 block mt-0.5">{metrics.sectorExposureChange}</span>
          </div>
        </div>

        {/* Dividend Income */}
        <div className="p-3.5 bg-zinc-950 rounded-lg border border-zinc-850 flex gap-3 items-start">
          <div className="p-2 bg-amber-950/40 text-amber-400 rounded-lg border border-amber-900/40 shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block">Yield Shift</span>
            <span className="text-sm font-medium text-zinc-200 block mt-0.5">{metrics.dividendImpact}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800 pt-4">
        <div className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-850 rounded-lg text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-zinc-400 font-medium">Risk Score Adjustment for {ticker}</span>
          </div>
          <span className="font-mono text-zinc-300 font-bold">{metrics.riskImpact}</span>
        </div>
      </div>
    </div>
  );
};
