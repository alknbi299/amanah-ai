/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CommitteeResult } from '../types/committee.types';
import { 
  Award, ShieldCheck, AlertCircle, Percent, Info, Scale, 
  ThumbsUp, ThumbsDown, Calendar, RefreshCw 
} from 'lucide-react';

interface CommitteeResultCardProps {
  result: CommitteeResult;
  onTriggerReevaluation: () => void;
}

export function CommitteeResultCard({ result, onTriggerReevaluation }: CommitteeResultCardProps) {
  const getRecStyles = (rec: string) => {
    switch (rec) {
      case 'Strong Buy':
        return 'bg-emerald-950/60 text-emerald-400 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.1)]';
      case 'Buy':
      case 'Buy Gradually':
        return 'bg-emerald-950/30 text-emerald-400 border-emerald-900/60';
      case 'Hold':
        return 'bg-amber-950/40 text-amber-400 border-amber-900/40';
      case 'Wait':
      case 'Research More':
        return 'bg-zinc-900 text-zinc-300 border-zinc-800';
      case 'Reduce':
        return 'bg-rose-950/30 text-rose-400 border-rose-900/50';
      case 'Sell':
        return 'bg-rose-950/50 text-rose-400 border-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.1)]';
      default:
        return 'bg-zinc-900 text-zinc-400 border-zinc-800';
    }
  };

  const getConfidenceBadge = (conf: string) => {
    switch (conf) {
      case 'Very High':
        return 'bg-purple-950/40 text-purple-400 border-purple-900/50';
      case 'High':
        return 'bg-blue-950/40 text-blue-400 border-blue-900/50';
      case 'Medium':
        return 'bg-zinc-900 text-zinc-300 border-zinc-800';
      default:
        return 'bg-red-950/40 text-rose-400 border-red-900/50';
    }
  };

  return (
    <div className="bg-zinc-950/20 border border-zinc-900 rounded-3xl p-6 space-y-6">
      
      {/* Header Result Line */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-900/80 pb-6">
        <div className="space-y-1">
          <span className="text-[10px] font-bold font-mono text-zinc-500 uppercase tracking-wider flex items-center gap-1">
            <Scale className="w-3.5 h-3.5 text-emerald-500" />
            Consolidated Committee Judgment • {result.stockId}
          </span>
          <div className="flex items-baseline gap-3">
            <span className={`text-xl sm:text-2xl font-black font-sans tracking-tight px-4 py-1.5 rounded-2xl border ${getRecStyles(result.finalRecommendation)}`}>
              {result.finalRecommendation}
            </span>
          </div>
        </div>

        {/* Aggregated Gauges */}
        <div className="flex items-center gap-6">
          <div className="space-y-1 text-right">
            <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase block">Consensus Score</span>
            <div className="flex items-center justify-end gap-2">
              <span className="text-xl font-bold font-mono text-zinc-100">{result.consensusScore}%</span>
              <div className="w-12 h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500" 
                  style={{ width: `${result.consensusScore}%` }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-1 text-right border-l border-zinc-900 pl-6">
            <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase block">Agreement Level</span>
            <div className="flex items-center justify-end gap-1.5">
              <Percent className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xl font-bold font-mono text-zinc-100">{result.agreementPercentage}%</span>
            </div>
          </div>

          <div className="space-y-1 text-right border-l border-zinc-900 pl-6 hidden sm:block">
            <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase block">Committee Confidence</span>
            <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${getConfidenceBadge(result.committeeConfidence)}`}>
              {result.committeeConfidence}
            </span>
          </div>
        </div>
      </div>

      {/* Structured Summary Narrative */}
      <div className="p-4 bg-emerald-950/10 border border-emerald-900/20 rounded-2xl space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400">
          <Award className="w-4 h-4 shrink-0" />
          <span>Fiduciary Narrative Synthesis</span>
        </div>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          {result.summary}
        </p>
      </div>

      {/* Majority vs Minority Opinions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Majority opinion block */}
        <div className="space-y-2 bg-zinc-950/30 border border-zinc-900 p-4 rounded-2xl">
          <span className="text-[10px] font-bold text-zinc-400 font-mono uppercase flex items-center gap-1">
            <ThumbsUp className="w-3.5 h-3.5 text-emerald-500" />
            Majority Alignment Opinion
          </span>
          <p className="text-xs text-zinc-400 leading-relaxed">
            {result.majorityOpinion}
          </p>
        </div>

        {/* Minority dissent block */}
        <div className="space-y-2 bg-zinc-950/30 border border-zinc-900 p-4 rounded-2xl">
          <span className="text-[10px] font-bold text-zinc-400 font-mono uppercase flex items-center gap-1">
            <ThumbsDown className="w-3.5 h-3.5 text-amber-500" />
            Minority Dissent / Risks Voice
          </span>
          <p className="text-xs text-zinc-400 leading-relaxed">
            {result.minorityOpinion}
          </p>
        </div>

      </div>

      {/* Supporting Evidence & Counterarguments list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-zinc-900/60 pt-6">
        
        {/* Supporting Evidence */}
        <div className="space-y-3">
          <span className="text-[10px] font-bold text-zinc-400 font-mono uppercase tracking-wider block">
            Aggregated Supporting Evidence (Fiduciary Bull Case)
          </span>
          <div className="space-y-2">
            {result.keyReasons.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                <span className="text-zinc-300 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Counterarguments & Risks */}
        <div className="space-y-3">
          <span className="text-[10px] font-bold text-zinc-400 font-mono uppercase tracking-wider block">
            Committee Risk Catalog & Counterarguments
          </span>
          <div className="space-y-2">
            {result.risks.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                <span className="text-zinc-300 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Meta Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-zinc-900 pt-5 text-[10px] text-zinc-500 font-mono">
        <div className="flex flex-wrap gap-4">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-zinc-600" />
            Next Scheduled Audit: <span className="text-zinc-300 font-bold">{result.reviewDate}</span>
          </span>
          <span>
            Telemetry Updated: <span className="text-zinc-300">{new Date(result.lastUpdated).toLocaleTimeString()}</span>
          </span>
        </div>

        <button 
          onClick={onTriggerReevaluation}
          className="text-[9px] font-bold font-mono text-emerald-400 hover:text-emerald-300 uppercase flex items-center gap-1"
        >
          <RefreshCw className="w-3 h-3 text-emerald-500" />
          <span>Force Committee Recalculation</span>
        </button>
      </div>

    </div>
  );
}
