/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BehaviouralCoachReport } from '../types/committee.types';
import { 
  Brain, ShieldCheck, HeartPulse, UserCheck, 
  HelpCircle, AlertOctagon, Lightbulb, Zap, HelpCircle as HelpIcon 
} from 'lucide-react';

interface BehaviouralCoachConsoleProps {
  report: BehaviouralCoachReport;
}

export function BehaviouralCoachConsole({ report }: BehaviouralCoachConsoleProps) {
  const getCategoryStyles = (cat: string) => {
    switch (cat) {
      case 'strength':
        return 'bg-emerald-950/30 text-emerald-400 border-emerald-900/50';
      case 'weakness':
      case 'bias':
        return 'bg-rose-950/30 text-rose-400 border-rose-900/50';
      default:
        return 'bg-zinc-900 text-zinc-300 border-zinc-800';
    }
  };

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'High':
        return 'bg-red-950/40 text-red-400 border-red-900/50';
      case 'Medium':
        return 'bg-amber-950/30 text-amber-400 border-amber-900/40';
      default:
        return 'bg-zinc-900 text-zinc-400 border-zinc-850';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Overview Block */}
      <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        <div className="md:col-span-4 flex flex-col items-center text-center space-y-3 md:border-r border-zinc-900 md:pr-6">
          <div className="p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-full">
            <Brain className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-zinc-100 font-mono uppercase tracking-wider">
              Amanah Behavioural Coach™
            </h3>
            <p className="text-[10px] text-zinc-500 font-mono mt-1">
              Fiduciary Cognitive Guardianship
            </p>
          </div>
        </div>

        <div className="md:col-span-8 space-y-3">
          <span className="text-[9px] font-bold text-zinc-500 uppercase font-mono tracking-wider block">Overall Committee Assessment</span>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed italic">
            "{report.overallAssessment}"
          </p>
        </div>

      </div>

      {/* Main grids: Strengths & Biases vs educational insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left column: Strengths & Avoidance recommendations */}
        <div className="space-y-4">
          
          {/* Avoidance Recommendations */}
          <div className="bg-zinc-950/30 border border-zinc-900 p-5 rounded-2xl space-y-3">
            <span className="text-[10px] font-bold text-rose-400 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4" />
              Avoidance Recommendations (Guardrails)
            </span>
            <div className="space-y-3 text-xs text-zinc-300">
              {report.avoidanceRecommendations.map((rec, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 bg-rose-950/10 border border-rose-950/30 rounded-xl">
                  <span className="text-rose-400 font-bold font-mono">AR-{idx+1}</span>
                  <span className="leading-relaxed">{rec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active cognitive biases detected */}
          <div className="bg-zinc-950/30 border border-zinc-900 p-5 rounded-2xl space-y-3">
            <span className="text-[10px] font-bold text-zinc-400 font-mono uppercase tracking-wider block">
              Identified Cognitive Biases
            </span>
            <div className="space-y-2.5">
              {report.dominantBiases.map((bias, idx) => {
                const [title, desc] = bias.split(':');
                return (
                  <div key={idx} className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1">
                    <h4 className="text-[11px] font-bold text-zinc-200 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      {title}
                    </h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed pl-3">{desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right column: Dynamic interactive insight cards (educational only) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
            <h3 className="text-[10px] font-bold text-zinc-400 font-mono uppercase tracking-wider">
              Educational Behavioral Cards Ledger
            </h3>
            <span className="text-[9px] bg-emerald-950/30 border border-emerald-900/40 text-emerald-400 px-2 py-0.5 rounded font-mono uppercase">
              Passive Monitoring Active
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {report.insights.map((ins) => (
              <div 
                key={ins.id}
                className="bg-zinc-950/50 border border-zinc-900 p-4 rounded-2xl space-y-2.5 hover:border-zinc-800 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[8px] font-bold font-mono uppercase px-1.5 py-0.5 rounded border ${getCategoryStyles(ins.category)}`}>
                      {ins.category}
                    </span>
                    <span className={`text-[8px] font-bold font-mono uppercase px-1.5 py-0.5 rounded border ${getImpactBadge(ins.impactLevel)}`}>
                      {ins.impactLevel} Impact
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-200">
                    {ins.title}
                  </h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    {ins.description}
                  </p>
                </div>

                <div className="border-t border-zinc-900/80 pt-2 mt-2 space-y-1">
                  <span className="text-[8px] font-bold font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                    <Lightbulb className="w-3 h-3" />
                    Recommended Remedy:
                  </span>
                  <p className="text-[10px] text-zinc-400 italic font-mono leading-normal">
                    {ins.remedyAction}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
