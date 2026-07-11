/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, TrendingUp, RefreshCcw, Shield, CheckCircle2, AlertCircle } from 'lucide-react';

interface WhatChangedProps {
  yesterdayState: string;
  todayState: string;
  reasons: string[];
  entityId: string;
}

export const WhatChangedComparison: React.FC<WhatChangedProps> = ({
  yesterdayState,
  todayState,
  reasons,
  entityId,
}) => {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-zinc-850 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <RefreshCcw className="w-4 h-4 text-emerald-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 font-mono">
              Integrity Comparison Engine
            </span>
          </div>
          <h3 className="text-sm font-bold tracking-tight text-zinc-200 mt-1">
            What Changed? ({entityId})
          </h3>
        </div>
        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
          24-Hour Comparison Drift
        </span>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Yesterday state card */}
        <div className="bg-zinc-900/40 border border-zinc-850 p-4 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-12 h-12 bg-zinc-800/20 rounded-bl-full flex items-center justify-center">
            <span className="text-[9px] font-mono text-zinc-600 font-bold -mt-2 -mr-2 rotate-45">YSTRDY</span>
          </div>
          <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold block">
            Previous Decision Vector
          </span>
          <div className="text-sm font-extrabold text-zinc-400 mt-2 font-mono">
            {yesterdayState}
          </div>
          <p className="text-[10px] text-zinc-500 font-sans leading-relaxed mt-2.5">
            Hold strategy was preserved based on standard lagging technical filters and standby quarterly margins files.
          </p>
        </div>

        {/* Today state card */}
        <div className="bg-zinc-900 border border-emerald-950 p-4 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-12 h-12 bg-emerald-500/10 rounded-bl-full flex items-center justify-center">
            <span className="text-[9px] font-mono text-emerald-400 font-bold -mt-2 -mr-2 rotate-45">TODAY</span>
          </div>
          <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-bold block">
            Active Current Strategy
          </span>
          <div className="text-sm font-extrabold text-emerald-400 mt-2 font-mono flex items-center gap-1.5">
            <span>{todayState}</span>
            <ArrowUpRight className="w-4 h-4 text-emerald-400 shrink-0" />
          </div>
          <p className="text-[10px] text-emerald-400/80 font-sans leading-relaxed mt-2.5">
            Current stance relies on verified debt settlement actions and modernized manufacturing optimization updates.
          </p>
        </div>
      </div>

      {/* Reasons section */}
      <div className="bg-zinc-900/55 border border-zinc-850 rounded-2xl p-4.5 space-y-3">
        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold block">
          Key Drivers of Strategy Drift:
        </span>

        <div className="space-y-2">
          {reasons.map((reason, idx) => (
            <div key={idx} className="flex gap-2.5 items-start text-xs text-zinc-200 font-sans leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{reason}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Integrity Note */}
      <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850/40 text-[10px] font-mono text-zinc-500 flex items-center gap-2">
        <Shield className="w-3.5 h-3.5 text-zinc-600" />
        <span>Amanah systems monitor drift factors constantly, preventing speculative model bias.</span>
      </div>
    </div>
  );
};
