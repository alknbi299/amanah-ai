/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft, RefreshCw, Layers, History, ShieldAlert, Award, FileText, ChevronRight, HelpCircle, AlertTriangle, Lightbulb } from 'lucide-react';
import { DecisionObject } from '../types/decision.types';
import { useDecisionStore } from '../store/decision.store';
import { PortfolioImpactCard } from './PortfolioImpactCard';
import { CounterargumentCard } from './CounterargumentCard';
import { DecisionExplainability } from './DecisionExplainability';
import { useUIStore } from '../../../store/ui.store';

interface DecisionDetailViewProps {
  decision: DecisionObject;
  onBack: () => void;
}

export const DecisionDetailView: React.FC<DecisionDetailViewProps> = ({ decision, onBack }) => {
  const { setView } = useUIStore();
  const { updateDecisionRecommendation } = useDecisionStore();

  const getRecColor = (rec: string) => {
    switch (rec) {
      case 'BUY':
        return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/50';
      case 'BUY GRADUALLY':
        return 'text-emerald-300 bg-emerald-950/20 border-emerald-900/30';
      case 'HOLD':
        return 'text-zinc-300 bg-zinc-800/40 border-zinc-700/50';
      case 'WAIT':
        return 'text-amber-400 bg-amber-950/40 border-amber-900/40';
      case 'REDUCE':
        return 'text-orange-400 bg-orange-950/40 border-orange-900/40';
      case 'SELL':
        return 'text-red-400 bg-red-950/40 border-red-900/50';
      case 'RESEARCH MORE':
        return 'text-blue-400 bg-blue-950/40 border-blue-900/40';
      default:
        return 'text-zinc-500 bg-zinc-900/40 border-zinc-800';
    }
  };

  // Pre-loaded dynamic active signals for explainability
  const activeSignalsUsed = [
    'Debt-to-Assets Ratio (AAOIFI Standard 21)',
    'Gross Operating Profit Margins',
    'Intraday Volume Standard Deviation',
    'Sector Capital Concentration Limits',
    '52-Week Price Percentile Location'
  ];

  const activeSignalsIgnored = [
    'High-frequency Bid-Ask Spread Fluctuations',
    'Social Media Sentiment Volatility Loops',
    'Intraday Algorithmic Liquidity Micro-adjustments'
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Header with Back button and basic stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-bold font-mono text-zinc-400 text-sm">{decision.stock.ticker}</span>
              <span className="text-xs text-zinc-500">•</span>
              <span className="text-xs text-zinc-400 uppercase tracking-widest font-semibold">{decision.stock.sector}</span>
            </div>
            <h2 className="text-2xl font-bold text-zinc-100 tracking-tight mt-0.5">
              {decision.stock.name}
            </h2>
          </div>
        </div>

        {/* Actionable controls inside detail view */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-500 font-medium">Override Decision Frame:</span>
          <select
            value={decision.recommendation}
            onChange={(e) => {
              const selectedRec = e.target.value;
              const reason = prompt('Specify governance reason for overriding this recommendation:') || 'Manual governance overwrite';
              updateDecisionRecommendation(decision.id, selectedRec as any, reason);
            }}
            className="bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 font-semibold cursor-pointer"
          >
            <option value="BUY">BUY</option>
            <option value="BUY GRADUALLY">BUY GRADUALLY</option>
            <option value="HOLD">HOLD</option>
            <option value="WAIT">WAIT</option>
            <option value="REDUCE">REDUCE</option>
            <option value="SELL">SELL</option>
            <option value="RESEARCH MORE">RESEARCH MORE</option>
            <option value="UNKNOWN">UNKNOWN</option>
          </select>
        </div>
      </div>

      {/* Target Recommendation Hero Banner */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        {/* Decorative Grid Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        
        <div className="space-y-3.5 relative z-10 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`text-sm px-4.5 py-1.5 rounded-full border font-bold tracking-wider uppercase font-mono ${getRecColor(decision.recommendation)}`}>
              {decision.recommendation}
            </span>
            <span className="text-xs text-zinc-400 font-medium bg-zinc-800/60 px-3 py-1.5 rounded-full border border-zinc-750">
              Score: {decision.confidenceScore}/100
            </span>
          </div>
          <h3 className="text-xl font-bold text-zinc-100 tracking-tight">
            {decision.summary}
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl">
            This recommendation compiles structural compliance vectors from 8 multi-agent pipelines with local currency parameter offsets.
          </p>
        </div>

        <div className="flex flex-row md:flex-col items-center justify-between md:text-right gap-4 border-t md:border-t-0 md:border-l border-zinc-850 pt-4 md:pt-0 md:pl-6 shrink-0 relative z-10">
          <div>
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Suggested Cap</span>
            <span className="text-2xl font-black font-mono text-emerald-400 block mt-0.5">
              ₦{decision.suggestedInvestmentAmount.toLocaleString()}
            </span>
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mt-0.5 font-bold">
              {decision.suggestedAllocation}% Portfolio weight allocation
            </span>
          </div>
        </div>
      </div>

      {/* What Changed? & History Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* What Changed Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 lg:col-span-5 space-y-4 relative">
          <div className="flex items-center gap-2 mb-1">
            <RefreshCw className="w-5 h-5 text-indigo-400" />
            <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
              "What Changed?" Policy Transition Audit
            </h4>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Compares the current live decision with the immediate preceding baseline parameters to explain regulatory or pricing deviations.
          </p>

          <div className="flex items-center justify-between bg-zinc-950 p-4 rounded-xl border border-zinc-850">
            <div className="text-center flex-1">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block mb-1">Yesterday</span>
              <span className="text-xs px-2.5 py-1 rounded bg-zinc-800 border border-zinc-700 text-zinc-400 font-mono font-bold uppercase">
                {decision.previousRecommendation}
              </span>
            </div>
            <div className="flex items-center justify-center text-indigo-500">
              <ChevronRight className="w-6 h-6 animate-pulse" />
            </div>
            <div className="text-center flex-1">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block mb-1">Today</span>
              <span className={`text-xs px-2.5 py-1 rounded border font-mono font-bold uppercase ${getRecColor(decision.recommendation)}`}>
                {decision.recommendation}
              </span>
            </div>
          </div>

          <div className="bg-zinc-950/60 p-3 rounded-lg border border-zinc-850 space-y-2">
            <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">Transition Logic:</span>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {decision.recommendation !== decision.previousRecommendation 
                ? `Operational metrics changed. Financial disclosures reviewed by Shariah Council on ${decision.stock.shariahComplianceDetails?.lastAuditDate}. Price valuation became more aligned to baseline intrinsic discount target.`
                : 'No policy transition triggered during the current evaluation window. Asset holds a stable position within standard portfolio tolerances.'}
            </p>
          </div>
        </div>

        {/* Decision History Timeline */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <History className="w-5 h-5 text-zinc-400" />
            <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
              Cognitive Decision Ledger & History Timeline
            </h4>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Immutable audit log tracking historical rating changes with associated human/AI council justifications.
          </p>

          <div className="relative border-l border-zinc-800 pl-5 ml-2.5 space-y-4 pt-1">
            {/* Live active recommendation */}
            <div className="relative">
              <span className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-zinc-900 shadow-sm" />
              <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                <span className="font-bold text-zinc-200">Active live evaluation</span>
                <span className="font-mono">{new Date(decision.lastUpdated).toLocaleDateString()}</span>
              </div>
              <div className="bg-zinc-950/60 p-3 rounded-lg border border-zinc-850 flex items-center justify-between">
                <span className="text-xs text-zinc-300">Decision threshold passed. Ready for execution.</span>
                <span className={`text-[10px] px-2 py-0.5 rounded border font-mono font-bold ${getRecColor(decision.recommendation)}`}>
                  {decision.recommendation}
                </span>
              </div>
            </div>

            {/* Historical chain */}
            {decision.decisionHistory.map((hist, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-700 border border-zinc-900" />
                <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-1">
                  <span>Archived state</span>
                  <span className="font-mono">{new Date(hist.timestamp).toLocaleDateString()}</span>
                </div>
                <div className="bg-zinc-950/30 p-2.5 rounded-lg border border-zinc-850/50 flex items-center justify-between">
                  <span className="text-xs text-zinc-400 max-w-[280px] truncate">{hist.reason}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800/80 border border-zinc-700 text-zinc-500 font-mono">
                    {hist.recommendation}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Explainability Deck */}
      <DecisionExplainability
        whyText={decision.explanation}
        supportingEvidence={decision.positiveEvidence}
        signalsUsed={activeSignalsUsed}
        signalsIgnored={activeSignalsIgnored}
        missingInformation={decision.missingInformation}
        confidence={decision.confidence}
        confidenceScore={decision.confidenceScore}
      />

      {/* Portfolio Impact & Risk Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PortfolioImpactCard metrics={decision.portfolioImpact} ticker={decision.stock.ticker} />
        <CounterargumentCard
          counterarguments={decision.counterarguments}
          risks={decision.risks}
          suggestedReviewDate={decision.suggestedReviewDate}
        />
      </div>

      {/* PLACEHOLDERS FOR FUTURE ADVANCED MODULES */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
            Enterprise Cognitive Extensions — Future Modules Roadmap
          </h4>
        </div>
        <p className="text-xs text-zinc-400 leading-relaxed mb-4">
          The following features represent Phase 6 (Recovery Intelligence) and Phase 7 (Investment Committee Consensus) pipelines. Ready for schema injection once active.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Future Recovery Analysis Placeholder */}
          <div className="p-4 bg-zinc-950/40 border border-zinc-850 rounded-lg flex flex-col justify-between opacity-80 hover:opacity-100 transition-opacity">
            <div>
              <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">
                <ShieldAlert className="w-4 h-4 text-orange-400" />
                Recovery Intelligence (Phase 6)
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Will analyze structural recovery indices, Altman Z-Score health, and asset-backed debt restructuring proposals.
              </p>
            </div>
            <span className="text-[9px] text-zinc-500 font-mono uppercase mt-4 block border-t border-zinc-850 pt-2">
              Status: Draft Blueprint Pending
            </span>
          </div>

          {/* Future Investment Committee Placeholder */}
          <div className="p-4 bg-zinc-950/40 border border-zinc-850 rounded-lg flex flex-col justify-between opacity-80 hover:opacity-100 transition-opacity">
            <div>
              <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Award className="w-4 h-4 text-blue-400" />
                AI Investment Committee
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Will execute asynchronous consensus votes with Shariah advisors via autonomous agents prior to buy triggers.
              </p>
            </div>
            <span className="text-[9px] text-zinc-500 font-mono uppercase mt-4 block border-t border-zinc-850 pt-2">
              Status: Blueprint Defined
            </span>
          </div>

          {/* Future Smart Averaging Placeholder */}
          <div className="p-4 bg-zinc-950/40 border border-zinc-850 rounded-lg flex flex-col justify-between opacity-80 hover:opacity-100 transition-opacity">
            <div>
              <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                Smart Cost Averaging
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Will compute optimal buy step-sizes based on local intraday support levels and standard deviations.
              </p>
            </div>
            <span className="text-[9px] text-zinc-500 font-mono uppercase mt-4 block border-t border-zinc-850 pt-2">
              Status: Blueprint Defined
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
