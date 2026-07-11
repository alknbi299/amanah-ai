/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useRecovery } from '../hooks/useRecovery';
import { useSignalStore } from '../../signals/store/signal.store';
import { 
  ArrowLeft, Calendar, FileText, Sparkles, ShieldAlert, 
  Activity, ArrowRight, CornerDownRight, HelpCircle, AlertTriangle, 
  ChevronRight, RefreshCw, Layers, TrendingUp, Compass, Info
} from 'lucide-react';

interface RecoveryDetailViewProps {
  stockId: string;
  onBack: () => void;
}

export function RecoveryDetailView({ stockId, onBack }: RecoveryDetailViewProps) {
  const { allRecoveries, setSelectedStockId } = useRecovery();
  const { signals } = useSignalStore();

  const recovery = allRecoveries.find(r => r.stockId === stockId);
  const [activeTab, setActiveTab] = useState<'evidence' | 'timeline' | 'signals'>('evidence');

  if (!recovery) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">
        <p className="text-zinc-400">Recovery audit trace not found for symbol {stockId}.</p>
        <button onClick={onBack} className="mt-4 px-4 py-2 bg-zinc-800 text-zinc-200 rounded-lg hover:bg-zinc-700 transition-colors text-xs font-semibold">
          Return to Dashboard
        </button>
      </div>
    );
  }

  // Get active signals for this stock
  const activeSignals = signals.filter(s => s.stockId === stockId && s.isActive);

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Strong Uptrend':
      case 'Confirmed Recovery':
        return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/40';
      case 'Early Recovery':
        return 'text-blue-400 bg-blue-950/40 border-blue-900/30';
      case 'Possible Bottom Formation':
        return 'text-indigo-400 bg-indigo-950/40 border-indigo-900/40';
      case 'Weak Downtrend':
        return 'text-amber-400 bg-amber-950/40 border-amber-900/30';
      case 'Strong Downtrend':
        return 'text-red-400 bg-red-950/40 border-red-900/40';
      default:
        return 'text-zinc-400 bg-zinc-900 border-zinc-800';
    }
  };

  const getConfidenceColor = (conf: string) => {
    switch (conf) {
      case 'Very High':
        return 'text-emerald-400 border-emerald-900 bg-emerald-950/20';
      case 'High':
        return 'text-blue-400 border-blue-900 bg-blue-950/20';
      case 'Medium':
        return 'text-amber-400 border-amber-900 bg-amber-950/20';
      default:
        return 'text-zinc-500 border-zinc-850 bg-zinc-900';
    }
  };

  // Extract simulated past score ("Yesterday" comparison)
  const sortedHistory = [...recovery.historicalRecovery].sort((a, b) => a.timestamp - b.timestamp);
  const currentSnapshot = sortedHistory[sortedHistory.length - 1];
  const yesterdaySnapshot = sortedHistory.length >= 2 ? sortedHistory[sortedHistory.length - 2] : null;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Upper Navigation Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-400 hover:text-zinc-200 transition-colors text-xs font-semibold bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 px-3 py-1.5 rounded-lg"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Recovery Dashboard
        </button>

        <div className="flex items-center gap-2 text-[10px] bg-zinc-950 border border-zinc-850 px-3 py-1 rounded-md text-zinc-500 font-mono uppercase">
          <span>Trace ID: AUD-{recovery.stockId}-{recovery.lastUpdated.toString().slice(-6)}</span>
        </div>
      </div>

      {/* Main Hero Card Overview */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
          <Activity className="w-40 h-40 text-zinc-100" />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <span className="font-extrabold font-mono text-zinc-100 text-sm tracking-wider bg-zinc-950 px-3 py-1 rounded border border-zinc-800">
            {recovery.stockId}
          </span>
          <span className={`text-[10px] font-bold uppercase font-mono px-2.5 py-1 rounded border tracking-wider ${getStageColor(recovery.recoveryStage)}`}>
            {recovery.recoveryStage}
          </span>
          <span className={`text-[10px] font-bold font-mono px-2.5 py-1 rounded border ${getConfidenceColor(recovery.confidence)}`}>
            {recovery.confidence} Confidence
          </span>
          <span className="text-[10px] font-semibold text-zinc-400 bg-zinc-950 px-2.5 py-1 rounded border border-zinc-850 font-mono">
            Trend: <strong className="text-zinc-200">{recovery.recoveryTrend}</strong>
          </span>
        </div>

        <h2 className="text-2xl font-bold text-zinc-100 tracking-tight">
          Recovery Intelligence Audit Ledger
        </h2>
        
        {/* Core Philosophy Warning Mandated Phrase */}
        <p className="text-sm text-zinc-300 mt-2 font-medium leading-relaxed max-w-4xl">
          {recovery.evidenceSummary}
        </p>

        {/* Highlight Score & Probability */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-850">
          <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850/60 relative">
            <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Evidence Score</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-extrabold font-mono text-emerald-400">{recovery.recoveryScore}</span>
              <span className="text-xs text-zinc-500 font-mono">/100</span>
            </div>
            <span className="text-[9px] text-zinc-500 font-mono block mt-1">Weighted metric strength.</span>
          </div>

          <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850/60 relative">
            <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Evidence Support Probability</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-extrabold font-mono text-indigo-400">{recovery.recoveryProbability}%</span>
            </div>
            <span className="text-[9px] text-zinc-500 font-mono block mt-1">Never states absolute certainty.</span>
          </div>

          {/* "What Changed" Comparison Box */}
          <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850/60 col-span-1 sm:col-span-2 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="block text-[10px] text-zinc-400 uppercase tracking-wider font-bold">Dynamic Calibration (What Changed?)</span>
              <span className="text-[9px] text-zinc-500 font-mono">24h delta</span>
            </div>
            <div className="flex items-center gap-4 mt-1.5">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-zinc-500">Prior:</span>
                <span className="text-sm font-semibold font-mono text-zinc-500">{yesterdaySnapshot ? yesterdaySnapshot.score : 65}</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-600" />
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-zinc-400">Current:</span>
                <span className="text-sm font-bold font-mono text-emerald-400">{recovery.recoveryScore}</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/30 text-emerald-400 border border-emerald-900/25">
                +{recovery.recoveryScore - (yesterdaySnapshot ? yesterdaySnapshot.score : 65)} units
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 leading-normal mt-1.5 font-sans">
              Calibration shift: Telemetry updates to {recovery.stockId} active weights have increased confidence metrics.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-zinc-800 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('evidence')}
          className={`px-4 py-2 border-b-2 transition-all ${activeTab === 'evidence' ? 'border-emerald-500 text-zinc-100' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
        >
          Evidentiary Audits
        </button>
        <button
          onClick={() => setActiveTab('signals')}
          className={`px-4 py-2 border-b-2 transition-all ${activeTab === 'signals' ? 'border-emerald-500 text-zinc-100' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
        >
          Signal Breakdown ({activeSignals.length})
        </button>
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2 border-b-2 transition-all ${activeTab === 'timeline' ? 'border-emerald-500 text-zinc-100' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
        >
          Calibration Timeline
        </button>
      </div>

      {/* Content Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (8 cols): Primary Analysis according to tab */}
        <div className="lg:col-span-8 space-y-6">
          
          {activeTab === 'evidence' && (
            <div className="space-y-6">
              {/* Support vs Counter Evidences Block */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Supporting evidence */}
                <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Supporting Evidence
                  </h3>
                  <div className="space-y-2">
                    {recovery.supportingEvidence.map((e, idx) => (
                      <div key={idx} className="flex gap-2 text-xs bg-zinc-950 p-3 rounded-lg border border-zinc-850/50">
                        <span className="font-mono text-emerald-500 text-xs shrink-0 font-bold">✓</span>
                        <p className="text-zinc-300 leading-normal font-normal">{e}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Counter evidence */}
                <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    Counter Evidence / Frictions
                  </h3>
                  <div className="space-y-2">
                    {recovery.counterEvidence.map((e, idx) => (
                      <div key={idx} className="flex gap-2 text-xs bg-zinc-950 p-3 rounded-lg border border-zinc-850/50">
                        <span className="font-mono text-amber-500 text-xs shrink-0 font-bold">⚠</span>
                        <p className="text-zinc-300 leading-normal font-normal">{e}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Strict Counterargument & Uncertainty Warning Panel */}
              <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-300 flex items-center gap-2">
                    <Compass className="w-4 h-4 text-indigo-400" />
                    Uncertainty & Analytical Counterargument
                  </h3>
                  <span className="text-[9px] bg-zinc-950 px-2 py-0.5 rounded text-zinc-500 border border-zinc-850 font-mono uppercase">
                    Risk-Adjusted Standard
                  </span>
                </div>
                
                {/* Custom self-argument against the recovery bottom */}
                <p className="text-xs text-zinc-300 leading-relaxed font-normal italic">
                  &ldquo;While technical indicators and capacity expansions have demonstrated initial margin improvement, volume confirmation remains moderately distributed. Macro factors including inflation curves, currency clearing friction, and upcoming quarterly policy revisions represent notable risk points. This calibration must never be treated as a guarantee that a cyclical bottom has been established.&rdquo;
                </p>

                <div className="pt-2 flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
                  <Info className="w-3.5 h-3.5 text-zinc-600" />
                  <span>The platform operates on evidence probability, not certain forecasts.</span>
                </div>
              </div>

              {/* Data gaps & missing evidence */}
              <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-zinc-500" />
                  Evidence Coverage Gaps & Missing Information
                </h3>
                <p className="text-xs text-zinc-500 font-normal leading-normal">
                  To achieve absolute quantitative validation, the following unresolved operational variables remain pending audit:
                </p>
                <div className="space-y-2">
                  {recovery.missingInformation.map((m, idx) => (
                    <div key={idx} className="bg-zinc-950 p-3 rounded-lg border border-zinc-850/50 text-xs flex items-center gap-3">
                      <span className="font-mono text-[9px] bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800 text-zinc-500">GAP-{idx+1}</span>
                      <p className="text-zinc-400 font-normal leading-normal">{m}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'signals' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300 border-b border-zinc-850 pb-2">
                Active Telemetry Input Ingestion
              </h3>
              <p className="text-xs text-zinc-400 font-sans leading-normal">
                These standardized signals flow directly from the **Amanah Signals Engine** and represent the actual evidence inputs powering the current Recovery Score.
              </p>

              <div className="space-y-3">
                {activeSignals.map((signal) => (
                  <div key={signal.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[10px] font-mono bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800 text-zinc-300">
                          {signal.signalCategory}
                        </span>
                        <h4 className="text-xs font-bold text-zinc-200">{signal.signalName}</h4>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-relaxed font-normal">{signal.summary}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                        signal.signalType === 'Positive' ? 'text-emerald-400 bg-emerald-950/20 border-emerald-900/30' :
                        signal.signalType === 'Negative' ? 'text-red-400 bg-red-950/20 border-red-900/30' : 'text-zinc-400 bg-zinc-950 border-zinc-850'
                      }`}>
                        {signal.signalType}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono">Weight: {(signal.weight * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-6">
              <div className="border-b border-zinc-850 pb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Evidence Calibration History Ledger
                </h3>
                <p className="text-[11px] text-zinc-500 font-sans mt-1">
                  Chronological audits tracking changes to the score and stage based on incoming sensory updates.
                </p>
              </div>

              {/* Timeline Flow */}
              <div className="relative border-l border-zinc-800 pl-4 space-y-6">
                {sortedHistory.map((h, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle marker */}
                    <div className="absolute -left-[21.5px] top-1 w-3 h-3 rounded-full bg-indigo-500 border-2 border-zinc-900" />
                    
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-500">
                          {new Date(h.timestamp).toLocaleDateString()} • {new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <span className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded border font-mono ${getStageColor(h.stage)}`}>
                          {h.stage}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-zinc-200 font-bold">Score: {h.score}</span>
                        <span className="text-zinc-400 font-semibold">Probability: {h.probability}%</span>
                        <span className="text-zinc-500 text-[10px] font-mono">Confidence: {h.confidence}</span>
                      </div>

                      <p className="text-[11px] text-zinc-500 italic leading-relaxed">
                        {h.reason || 'Telemetry validation check completed successfully.'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Column (4 cols): Sidebars, Score formation, Risks, Future Events */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Explainable Score Formation Panel */}
          <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-200 border-b border-zinc-850 pb-2">
              Explainable Score Breakdown
            </h3>
            <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
              Calculated using the standard Amanah analytical balance. Category weights represent normalized sub-segment coverage.
            </p>

            <div className="space-y-3 font-mono text-xs">
              {Object.entries(recovery.categoryScores).map(([category, value]) => (
                <div key={category} className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] text-zinc-400 font-bold uppercase">
                    <span>{category}</span>
                    <span className="text-zinc-200">{value}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-850">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        value >= 75 ? 'bg-emerald-500' :
                        value >= 50 ? 'bg-indigo-500' :
                        value >= 30 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850/60 text-[10px] leading-relaxed text-zinc-500">
              <strong className="text-zinc-400 block mb-1 font-sans">Formula:</strong>
              Score = Σ(Positive Weights * Signal Strength) / Total Weights. Calculated continuously at database edge.
            </div>
          </div>

          {/* Key Uncertainty risks */}
          <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-200 border-b border-zinc-850 pb-2 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
              Primary Risk Summary
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
              {recovery.riskSummary}
            </p>

            <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850/60 text-[10px] font-mono text-zinc-500 space-y-1">
              <span className="block text-[9px] uppercase tracking-wider text-zinc-500">Review schedule</span>
              <div className="flex items-center gap-1.5 text-zinc-300">
                <Calendar className="w-3.5 h-3.5 text-zinc-600" />
                <span>Next Audit: {new Date(recovery.reviewDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Future AI Roadmap Notes placeholder */}
          {recovery.futureAINotes && (
            <div className="bg-zinc-950 border border-indigo-950/70 p-5 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-indigo-950/45 text-[9px] text-indigo-400 border-l border-b border-indigo-900/40 px-3 py-1 rounded-bl-lg font-mono font-bold">
                MAPPED GATEWAY
              </div>
              <div className="flex items-center gap-1.5 text-indigo-400 mb-2">
                <Sparkles className="w-4.5 h-4.5 shrink-0" />
                <h4 className="text-xs font-bold uppercase tracking-wider">Sprint 8 Integration</h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                {recovery.futureAINotes}
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
