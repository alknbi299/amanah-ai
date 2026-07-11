/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useDecisionStore } from '../store/decision.store';
import { useUIStore } from '../../../store/ui.store';
import { InvestmentAmountCard } from './InvestmentAmountCard';
import { DecisionDetailView } from './DecisionDetailView';
import { 
  Cpu, LayoutGrid, Scale, TrendingUp, Calendar, 
  Sparkles, ShieldCheck, AlertTriangle, HelpCircle, 
  ListOrdered, Layers, Search, Eye
} from 'lucide-react';

export default function TodaysDecisionsView() {
  const { 
    decisions, 
    selectedDecisionId, 
    setSelectedDecisionId 
  } = useDecisionStore();

  const getRecColor = (rec: string) => {
    switch (rec) {
      case 'BUY':
        return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/40';
      case 'BUY GRADUALLY':
        return 'text-emerald-300 bg-emerald-950/20 border-emerald-900/20';
      case 'HOLD':
        return 'text-zinc-300 bg-zinc-800/40 border-zinc-700/50';
      case 'WAIT':
        return 'text-amber-400 bg-amber-950/40 border-amber-900/30';
      case 'REDUCE':
        return 'text-orange-400 bg-orange-950/40 border-orange-900/35';
      case 'SELL':
        return 'text-red-400 bg-red-950/40 border-red-900/40';
      case 'RESEARCH MORE':
        return 'text-blue-400 bg-blue-950/40 border-blue-900/30';
      default:
        return 'text-zinc-500 bg-zinc-900 border-zinc-800';
    }
  };

  const getConfidenceBadgeColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/30';
    if (score >= 75) return 'text-blue-400 bg-blue-950/40 border-blue-900/30';
    return 'text-amber-400 bg-amber-950/40 border-amber-900/30';
  };

  const getPriorityBadgeColor = (priority: number) => {
    if (priority <= 2) return 'bg-indigo-950/50 text-indigo-300 border-indigo-900/50';
    return 'bg-zinc-800 text-zinc-400 border-zinc-700/50';
  };

  if (selectedDecisionId) {
    const selectedDecision = decisions.find(d => d.id === selectedDecisionId);
    if (selectedDecision) {
      return (
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <DecisionDetailView 
            decision={selectedDecision} 
            onBack={() => setSelectedDecisionId(null)} 
          />
        </div>
      );
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      {/* Upper banner section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Governance Decision Plane
            </span>
          </div>
          <h1 className="text-3xl font-bold text-zinc-100 tracking-tight mt-1">
            Today's Decisions
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Standardised compliance and investment guidelines generated deterministically for high-conviction execution.
          </p>
        </div>

        {/* Informative summary tags */}
        <div className="flex items-center gap-3">
          <div className="text-xs text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>5 Active Decision Profiles</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Grid: Decision Cards List */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
              <LayoutGrid className="w-4 h-4 text-emerald-400" />
              Active Holding Decision Matrix
            </h3>
            <span className="text-xs text-zinc-500">Click card for deep-dive evidence logs</span>
          </div>

          <div className="space-y-4">
            {decisions.map((decision) => {
              const previewReasoning = decision.explanation.length > 140 
                ? `${decision.explanation.slice(0, 140)}...` 
                : decision.explanation;

              return (
                <div
                  key={decision.id}
                  onClick={() => setSelectedDecisionId(decision.id)}
                  className="bg-zinc-900 hover:bg-zinc-850/80 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 shadow-sm transition-all duration-300 cursor-pointer group relative overflow-hidden"
                >
                  {/* Accent Highlight for High Priority */}
                  {decision.priority === 1 && (
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-indigo-500" />
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    {/* Company and basic markers */}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold font-mono text-zinc-100 text-sm tracking-wide bg-zinc-950 px-2.5 py-0.5 rounded border border-zinc-850">
                          {decision.stock.ticker}
                        </span>
                        <h4 className="text-sm font-bold text-zinc-300 group-hover:text-zinc-100 transition-colors">
                          {decision.stock.name}
                        </h4>
                      </div>
                      <p className="text-[11px] text-zinc-500 font-medium mt-1 uppercase tracking-widest">
                        {decision.stock.sector} • {decision.stock.industry}
                      </p>
                    </div>

                    {/* Metadata Badges */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase font-mono px-3 py-1 rounded border tracking-wider ${getRecColor(decision.recommendation)}`}>
                        {decision.recommendation}
                      </span>
                      <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${getConfidenceBadgeColor(decision.confidenceScore)}`}>
                        {decision.confidence} Confidence
                      </span>
                      <span className={`text-[10px] font-semibold px-2.5 py-1 rounded border uppercase ${getPriorityBadgeColor(decision.priority)}`}>
                        Rank #{decision.priority}
                      </span>
                    </div>
                  </div>

                  {/* Summary / Reasoning Preview */}
                  <div className="mt-4 bg-zinc-950 p-3.5 rounded-lg border border-zinc-850/50">
                    <p className="text-xs font-bold text-zinc-200 mb-1">
                      {decision.summary}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                      {previewReasoning}
                    </p>
                  </div>

                  {/* Portfolio Impact preview section */}
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-zinc-850">
                    <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                      <Scale className="w-3.5 h-3.5 text-indigo-400" />
                      <span className="truncate">Impact: {decision.portfolioImpact.diversificationImpact}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-zinc-400 sm:justify-end">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Suggested Amt: <strong className="text-zinc-200 font-mono">₦{decision.suggestedInvestmentAmount.toLocaleString()}</strong></span>
                    </div>
                  </div>

                  {/* Bottom bar with status tags, updated timestamp & future placeholders */}
                  <div className="mt-4 pt-3.5 border-t border-zinc-850 flex flex-wrap items-center justify-between gap-3 text-[10px] text-zinc-500">
                    <div className="flex items-center gap-4">
                      <span>Last Audited: {new Date(decision.lastUpdated).toLocaleDateString()}</span>
                      {decision.risks && decision.risks.length > 0 && (
                        <span className="flex items-center gap-1 text-red-400 bg-red-950/20 px-1.5 py-0.5 rounded border border-red-900/20">
                          <AlertTriangle className="w-3 h-3" />
                          Risk: {decision.risks[0]}
                        </span>
                      )}
                    </div>

                    {/* Integrated future AI placeholders inside card */}
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] bg-zinc-950 border border-zinc-850/80 px-2 py-0.5 rounded text-zinc-500 font-mono">
                        [Future Recovery Target]
                      </span>
                      <span className="text-[9px] bg-zinc-950 border border-zinc-850/80 px-2 py-0.5 rounded text-zinc-500 font-mono">
                        [Future AI Agent Pool]
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Suggested Capital Allocation Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <InvestmentAmountCard />
        </div>
      </div>
    </div>
  );
}
