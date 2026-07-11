/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ExplanationHistoryItem } from '../types/explainability.types';
import { Clock, ArrowDown, Sparkles, Activity } from 'lucide-react';

interface ReasoningTimelineProps {
  history: ExplanationHistoryItem[];
  currentStage: string;
}

export const ReasoningTimeline: React.FC<ReasoningTimelineProps> = ({ history, currentStage }) => {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 space-y-4">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 font-mono">
            Reasoning Timeline™
          </span>
        </div>
        <h3 className="text-sm font-bold tracking-tight text-zinc-200 mt-1">
          Historical Audit Explanations & Evolution
        </h3>
      </div>

      {history.length === 0 ? (
        <div className="p-6 bg-zinc-900/30 border border-zinc-850/60 rounded-2xl text-center">
          <p className="text-xs text-zinc-500 font-sans italic">No prior explanation states logged. Holding initial baseline state.</p>
        </div>
      ) : (
        <div className="relative border-l border-zinc-800 pl-6 ml-3 py-2 space-y-8">
          {/* Active current state node */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-zinc-950 animate-pulse" />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[9px] text-emerald-400 font-mono font-bold uppercase bg-emerald-950/20 px-1.5 py-0.2 rounded border border-emerald-900/30">
                  Active Real-time State
                </span>
                <span className="text-[10px] text-zinc-500 font-mono">Today</span>
              </div>
              <h4 className="text-xs font-bold text-zinc-100">{currentStage}</h4>
              <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                The current explanation represents the highest-integrity consensus trace incorporating all recently processed market intelligence feeds.
              </p>
            </div>
          </div>

          {/* Historical points */}
          {history.map((item, index) => (
            <div key={index} className="relative">
              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-zinc-700 border-4 border-zinc-950" />
              
              <div className="bg-zinc-900/40 border border-zinc-850 rounded-2xl p-4 space-y-3 text-left">
                {/* Date and trigger */}
                <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-zinc-600" />
                    {new Date(item.timestamp).toLocaleDateString()}
                  </span>
                  <span className="bg-zinc-950 border border-zinc-800 px-2 py-0.5 rounded text-zinc-400 font-bold uppercase">
                    Triggered by: {item.triggeredBy}
                  </span>
                </div>

                {/* State shift flow */}
                <div className="flex items-center gap-2 bg-zinc-950 p-2.5 rounded-xl border border-zinc-850/40 text-xs font-mono">
                  <span className="text-zinc-500 font-medium">{item.previousState}</span>
                  <ArrowDown className="w-3 h-3 text-zinc-600 rotate-270" />
                  <span className="text-emerald-400 font-extrabold">{item.currentState}</span>
                </div>

                {/* Reasons for change */}
                <div className="space-y-1.5">
                  <span className="text-[9px] text-zinc-500 font-bold uppercase font-mono block">Reasons for Modification:</span>
                  <ul className="space-y-1 pl-1">
                    {item.reasons.map((reason, rIdx) => (
                      <li key={rIdx} className="flex gap-2 items-start text-[11px] text-zinc-300 font-sans leading-relaxed">
                        <Sparkles className="w-3 top-0.5 h-3 text-indigo-400 shrink-0" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
