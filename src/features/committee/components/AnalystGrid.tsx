/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnalystEvaluation } from '../types/committee.types';
import { 
  User, CheckCircle, Percent, AlertTriangle, Shield, 
  TrendingUp, TrendingDown, HelpCircle, Activity 
} from 'lucide-react';

interface AnalystGridProps {
  analysts: AnalystEvaluation[];
  selectedAnalystId: string;
  onSelectAnalyst: (id: string) => void;
}

export function AnalystGrid({ analysts, selectedAnalystId, onSelectAnalyst }: AnalystGridProps) {
  const getRecStyles = (rec: string) => {
    switch (rec) {
      case 'Strong Buy':
        return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/50';
      case 'Buy':
      case 'Buy Gradually':
        return 'text-emerald-400 bg-emerald-950/20 border-emerald-900/30';
      case 'Hold':
        return 'text-amber-400 bg-amber-950/30 border-amber-900/30';
      case 'Wait':
      case 'Research More':
        return 'text-zinc-300 bg-zinc-900 border-zinc-800';
      case 'Reduce':
      case 'Sell':
        return 'text-rose-400 bg-rose-950/30 border-rose-900/40';
      default:
        return 'text-zinc-400 bg-zinc-900 border-zinc-800';
    }
  };

  const getAnalystIcon = (id: string) => {
    switch (id) {
      case 'portfolio-manager':
        return <Activity className="w-4 h-4 text-blue-400" />;
      case 'fundamental-analyst':
        return <TrendingUp className="w-4 h-4 text-emerald-400" />;
      case 'technical-analyst':
        return <Activity className="w-4 h-4 text-purple-400" />;
      case 'shariah-analyst':
        return <Shield className="w-4 h-4 text-emerald-400" />;
      case 'risk-analyst':
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      default:
        return <User className="w-4 h-4 text-zinc-400" />;
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
        <h3 className="text-[10px] font-bold text-zinc-400 font-mono uppercase tracking-wider">
          Specialist Panel Committee Votes (10 Members)
        </h3>
        <span className="text-[9px] font-mono text-zinc-500 font-bold">CLICK CARD TO DETECT LOGS</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {analysts.map((analyst) => {
          const isSelected = analyst.id === selectedAnalystId;
          return (
            <div
              key={analyst.id}
              onClick={() => onSelectAnalyst(analyst.id)}
              className={`border p-3.5 rounded-2xl cursor-pointer transition-all space-y-2.5 flex flex-col justify-between group ${
                isSelected
                  ? 'bg-zinc-900/80 border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.05)]'
                  : 'bg-zinc-950/40 border-zinc-900 hover:border-zinc-800 hover:bg-zinc-950/70'
              }`}
            >
              {/* Identity Row */}
              <div className="space-y-1">
                <div className="flex items-start justify-between gap-1">
                  <div className="p-1 rounded bg-zinc-900 border border-zinc-800 group-hover:border-zinc-700 transition-colors">
                    {getAnalystIcon(analyst.id)}
                  </div>
                  <span className="text-[8px] font-bold font-mono text-zinc-500 uppercase tracking-widest">
                    {analyst.confidenceScore}% conf
                  </span>
                </div>
                <h4 className="text-[11px] font-bold text-zinc-200 group-hover:text-zinc-100 transition-colors truncate">
                  {analyst.name}
                </h4>
                <p className="text-[9px] text-zinc-500 truncate leading-tight">
                  {analyst.responsibility}
                </p>
              </div>

              {/* Vote Row */}
              <div className="flex items-center justify-between pt-1.5 border-t border-zinc-900/60 mt-1">
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${getRecStyles(analyst.recommendation)}`}>
                  {analyst.recommendation}
                </span>
                <span className="text-[8px] font-mono text-zinc-600 font-bold uppercase truncate max-w-[50px]">
                  {analyst.confidence}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
