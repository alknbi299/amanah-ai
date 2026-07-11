/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useCommitteeStore } from '../store/committee.store';
import { CommitteeResultCard } from './CommitteeResultCard';
import { AnalystGrid } from './AnalystGrid';
import { AnalystDetailPanel } from './AnalystDetailPanel';
import { BehaviouralCoachConsole } from './BehaviouralCoachConsole';
import { 
  Brain, ShieldCheck, Scale, Award, Layers, History, HelpCircle, 
  ChevronRight, TrendingUp, AlertTriangle, ListFilter, Users, BookOpen, 
  CheckCircle2, Flame, Search, ArrowRight, Eye, RefreshCw
} from 'lucide-react';

export function CommitteeDashboardView() {
  const {
    selectedStockId,
    selectedAnalystId,
    committeeResult,
    analysts,
    history,
    dashboardStats,
    coachReport,
    setSelectedStockId,
    setSelectedAnalystId,
    refreshActiveData,
    submitManualReevaluation
  } = useCommitteeStore();

  const [activeTab, setActiveTab] = useState<'report' | 'stats' | 'coach' | 'history'>('report');

  const getHistoryBadge = (rec: string) => {
    switch (rec) {
      case 'Strong Buy':
      case 'Buy':
      case 'Buy Gradually':
        return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/50';
      case 'Hold':
        return 'text-amber-400 bg-amber-950/30 border-amber-900/40';
      case 'Wait':
        return 'text-zinc-400 bg-zinc-900 border-zinc-800';
      default:
        return 'text-rose-400 bg-rose-950/30 border-rose-900/40';
    }
  };

  const getReviewPriorityStyle = (prio: string) => {
    switch (prio) {
      case 'Critical':
        return 'text-red-400 bg-red-950/40 border-red-900/50';
      case 'High':
        return 'text-amber-400 bg-amber-950/30 border-amber-900/40';
      default:
        return 'text-zinc-400 bg-zinc-900 border-zinc-850';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-900 pb-5">
        <div>
          <span className="text-[10px] bg-emerald-950/40 text-emerald-400 font-bold border border-emerald-900/40 px-3 py-1 rounded-full uppercase tracking-widest font-mono">
            Amanah Committee Room • Tier-0
          </span>
          <h1 className="text-xl font-extrabold font-sans text-zinc-100 tracking-tight mt-2 flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-400 shrink-0" />
            Fiduciary Investment Committee™
          </h1>
          <p className="text-xs text-zinc-400 mt-1 max-w-2xl leading-relaxed">
            The formal decision-making framework composed of 10 independent specialist analyst perspectives. Aggregates multi-persona consensus before committing long-term capital tranches.
          </p>
        </div>

        {/* Central Stock selector */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold font-mono text-zinc-500 uppercase">Audit Target:</span>
          <select
            value={selectedStockId}
            onChange={(e) => setSelectedStockId(e.target.value)}
            className="bg-zinc-950 border border-zinc-850 text-xs font-bold font-mono text-zinc-200 px-3 py-2 rounded-xl focus:outline-none focus:border-zinc-700"
          >
            <option value="DANGCEM">DANGCEM (Dangote Cement)</option>
            <option value="MTNN">MTNN (MTN Nigeria)</option>
            <option value="NESTLE">NESTLE (Nestle Nigeria)</option>
          </select>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex items-center justify-between bg-zinc-950/60 p-1 border border-zinc-900 rounded-xl">
        <div className="flex gap-1.5 flex-wrap">
          <button
            onClick={() => setActiveTab('report')}
            className={`text-[10px] font-bold font-mono uppercase px-3 py-2 rounded-lg transition-all ${
              activeTab === 'report'
                ? 'bg-zinc-900 text-zinc-100 border border-zinc-800'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Committee Judgment & Specialist Grid
          </button>
          
          <button
            onClick={() => setActiveTab('stats')}
            className={`text-[10px] font-bold font-mono uppercase px-3 py-2 rounded-lg transition-all ${
              activeTab === 'stats'
                ? 'bg-zinc-900 text-zinc-100 border border-zinc-800'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Highest Conviction & Review Queue
          </button>

          <button
            onClick={() => setActiveTab('coach')}
            className={`text-[10px] font-bold font-mono uppercase px-3 py-2 rounded-lg transition-all ${
              activeTab === 'coach'
                ? 'bg-zinc-900 text-zinc-100 border border-zinc-800'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Cognitive Coach Report
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`text-[10px] font-bold font-mono uppercase px-3 py-2 rounded-lg transition-all ${
              activeTab === 'history'
                ? 'bg-zinc-900 text-zinc-100 border border-zinc-800'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Historical Judgment Ledger
          </button>
        </div>

        <button
          onClick={refreshActiveData}
          className="text-[9px] font-bold font-mono text-zinc-500 hover:text-zinc-300 uppercase px-3 py-1.5 flex items-center gap-1"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Sync Data</span>
        </button>
      </div>

      {/* Main viewport */}
      <div className="min-h-[420px]">
        
        {/* Tab 1: Consolidated Committee Report & Specialist Grid */}
        {activeTab === 'report' && (
          <div className="space-y-6">
            
            {/* Integrated Result card */}
            <CommitteeResultCard 
              result={committeeResult} 
              onTriggerReevaluation={refreshActiveData}
            />

            {/* 10 Analyst Grid voting panel */}
            <AnalystGrid 
              analysts={analysts} 
              selectedAnalystId={selectedAnalystId} 
              onSelectAnalyst={setSelectedAnalystId}
            />

            {/* Underneath: Detail log panel for selected analyst */}
            {analysts.find(a => a.id === selectedAnalystId) && (
              <AnalystDetailPanel 
                analyst={analysts.find(a => a.id === selectedAnalystId)!} 
                onSubmitOverride={submitManualReevaluation}
              />
            )}

          </div>
        )}

        {/* Tab 2: Dashboard stats (conviction / queues) */}
        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Highest Conviction Ideas card */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-5 space-y-4">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-200 border-b border-zinc-900/60 pb-3">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Highest Conviction Assets</span>
              </div>
              <div className="space-y-2.5">
                {dashboardStats.highestConvictionIdeas.map((idea, idx) => (
                  <div key={idx} className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-zinc-200 block">{idea.stockId}</span>
                      <span className="text-[9px] text-zinc-500 font-mono">Consensus Score: {idea.score}%</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-emerald-950/30 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40">
                      {idea.recommendation}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Largest Disagreements */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-5 space-y-4">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-200 border-b border-zinc-900/60 pb-3">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>Largest Disagreements</span>
              </div>
              <div className="space-y-2.5">
                {dashboardStats.largestDisagreements.map((idea, idx) => (
                  <div key={idx} className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-zinc-200 block">{idea.stockId}</span>
                      <span className="text-[9px] text-zinc-500 font-mono">Agreement: {idea.agreement}%</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-amber-950/30 text-amber-400 px-2 py-0.5 rounded border border-amber-900/30">
                      {idea.spread}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highest Risk holdings */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-5 space-y-4">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-200 border-b border-zinc-900/60 pb-3">
                <Flame className="w-4 h-4 text-red-400" />
                <span>Highest Risk Holdings</span>
              </div>
              <div className="space-y-2.5">
                {dashboardStats.highestRiskHoldings.map((idea, idx) => (
                  <div key={idx} className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black text-zinc-200">{idea.stockId}</span>
                      <span className="text-[9px] text-red-400 font-mono font-bold">Severity: {idea.riskScore}%</span>
                    </div>
                    <p className="text-[10px] text-zinc-500 leading-snug">{idea.mainRisk}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Review Queue */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-5 space-y-4 md:col-span-2">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-200 border-b border-zinc-900/60 pb-3">
                <Users className="w-4 h-4 text-blue-400" />
                <span>Fiduciary Review Queue</span>
              </div>
              <div className="space-y-2.5">
                {dashboardStats.reviewQueue.map((queue, idx) => (
                  <div key={idx} className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <span className="text-xs font-black text-zinc-200 block">{queue.stockId}</span>
                      <p className="text-[10px] text-zinc-400">{queue.reason}</p>
                    </div>
                    <span className={`text-[8px] font-mono font-bold uppercase px-2 py-0.5 rounded border self-start sm:self-center ${getReviewPriorityStyle(queue.priority)}`}>
                      {queue.priority} Priority
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Board reviews */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-5 space-y-4">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-200 border-b border-zinc-900/60 pb-3">
                <BookOpen className="w-4 h-4 text-purple-400" />
                <span>Upcoming Reviews Schedule</span>
              </div>
              <div className="space-y-2.5">
                {dashboardStats.upcomingReviews.map((rev, idx) => (
                  <div key={idx} className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-zinc-200 block">{rev.stockId}</span>
                      <span className="text-[9px] text-zinc-500 font-mono">{rev.type}</span>
                    </div>
                    <span className="text-[9px] text-zinc-400 font-mono font-bold">{rev.date}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Tab 3: Cognitive behavioral coach report */}
        {activeTab === 'coach' && (
          <BehaviouralCoachConsole report={coachReport} />
        )}

        {/* Tab 4: Historical recommendations timeline ledger */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <h3 className="text-[10px] font-bold text-zinc-400 font-mono uppercase tracking-wider">
                Committee Release & Change Audit Logs
              </h3>
              <span className="text-[9px] text-zinc-500 font-mono">CHRONOLOGICAL SECURE LEDGER</span>
            </div>

            <div className="space-y-4">
              {history.length === 0 ? (
                <div className="p-8 text-center bg-zinc-950/40 border border-zinc-900 rounded-2xl text-zinc-500 font-mono italic text-xs">
                  No historical reviews logged for {selectedStockId} in the current session.
                </div>
              ) : (
                history.map((item) => (
                  <div key={item.id} className="p-5 bg-zinc-950/30 border border-zinc-900 rounded-2xl space-y-4 hover:border-zinc-850 transition-colors">
                    
                    {/* Log top details */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-900/50 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-zinc-200">[{item.stockId}]</span>
                        <span className="text-[10px] font-mono text-zinc-500">ID: {item.id}</span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-[10px] font-mono">
                        <span className="text-zinc-500">{new Date(item.timestamp).toLocaleDateString()}</span>
                        <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded border ${
                          item.confidenceTrend === 'improving' ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/40' : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                        }`}>
                          Trend: {item.confidenceTrend}
                        </span>
                      </div>
                    </div>

                    {/* Recommendations Shift row */}
                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getHistoryBadge(item.previousRecommendation)}`}>
                        {item.previousRecommendation}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-600" />
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getHistoryBadge(item.currentRecommendation)}`}>
                        {item.currentRecommendation}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 font-bold ml-2">
                        Consensus: {item.consensusScore}%
                      </span>
                    </div>

                    {/* Analytical summaries */}
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-zinc-500 uppercase font-mono block">Analytical Trigger Statement</span>
                      <p className="text-xs text-zinc-300 leading-relaxed font-sans">{item.whatChanged}</p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-zinc-500 uppercase font-mono block">Causal Reasoning</span>
                      <p className="text-xs text-zinc-400 leading-relaxed font-mono">{item.whyItChanged}</p>
                    </div>

                  </div>
                ))
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
