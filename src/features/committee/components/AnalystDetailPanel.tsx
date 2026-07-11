/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnalystEvaluation, AnalystRecommendation, CommitteeConfidenceLevel } from '../types/committee.types';
import { 
  User, CheckCircle2, ShieldAlert, Cpu, ArrowRight, ShieldCheck, 
  Sparkles, History, Send, Layers, HelpCircle, Activity 
} from 'lucide-react';

interface AnalystDetailPanelProps {
  analyst: AnalystEvaluation;
  onSubmitOverride: (
    analystId: string, 
    newRec: AnalystRecommendation, 
    newConfidence: CommitteeConfidenceLevel, 
    summary: string
  ) => void;
}

export function AnalystDetailPanel({ analyst, onSubmitOverride }: AnalystDetailPanelProps) {
  // Override form states
  const [showOverride, setShowOverride] = useState(false);
  const [formRec, setFormRec] = useState<AnalystRecommendation>(analyst.recommendation);
  const [formConf, setFormConf] = useState<CommitteeConfidenceLevel>(analyst.confidence);
  const [formSummary, setFormSummary] = useState(analyst.evaluationSummary);

  const handleOverrideSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitOverride(analyst.id, formRec, formConf, formSummary);
    setShowOverride(false);
  };

  const getRecStyles = (rec: string) => {
    switch (rec) {
      case 'Strong Buy':
        return 'bg-emerald-950/40 text-emerald-400 border-emerald-900/50';
      case 'Buy':
      case 'Buy Gradually':
        return 'bg-emerald-950/20 text-emerald-400 border-emerald-900/30';
      case 'Hold':
        return 'bg-amber-950/30 text-amber-400 border-amber-900/30';
      case 'Wait':
      case 'Research More':
        return 'bg-zinc-900 text-zinc-300 border-zinc-800';
      default:
        return 'bg-rose-950/30 text-rose-400 border-rose-900/40';
    }
  };

  return (
    <div className="bg-zinc-950/20 border border-zinc-900 rounded-3xl p-5 space-y-5">
      
      {/* Analyst Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-900 pb-4">
        <div>
          <span className="text-[9px] font-bold font-mono text-emerald-400 uppercase tracking-widest bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-900/40">
            Specialist Focal Review
          </span>
          <h2 className="text-sm font-extrabold font-sans text-zinc-100 tracking-tight mt-1">
            {analyst.name} Detailed Log
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5 leading-snug">
            {analyst.description}
          </p>
        </div>

        <button
          onClick={() => {
            setShowOverride(!showOverride);
            setFormRec(analyst.recommendation);
            setFormConf(analyst.confidence);
            setFormSummary(analyst.evaluationSummary);
          }}
          className="text-[10px] font-mono bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 font-bold uppercase px-3 py-1.5 rounded-xl transition-all"
        >
          {showOverride ? 'Cancel Override' : 'Override Signal'}
        </button>
      </div>

      {/* Override Form */}
      {showOverride && (
        <form onSubmit={handleOverrideSubmit} className="bg-zinc-950 border border-zinc-850 p-4 rounded-2xl space-y-4">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 border-b border-zinc-900 pb-2">
            <Cpu className="w-4 h-4 shrink-0" />
            <span>SPECIALIST OVERRIDE SIMULATOR</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Simulated Vote</label>
              <select
                value={formRec}
                onChange={(e) => setFormRec(e.target.value as AnalystRecommendation)}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2.5 py-1.5 rounded-lg focus:outline-none"
              >
                <option value="Strong Buy">Strong Buy</option>
                <option value="Buy">Buy</option>
                <option value="Buy Gradually">Buy Gradually</option>
                <option value="Hold">Hold</option>
                <option value="Wait">Wait</option>
                <option value="Research More">Research More</option>
                <option value="Reduce">Reduce</option>
                <option value="Sell">Sell</option>
                <option value="Pass">Pass</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Analyst Confidence Weight</label>
              <select
                value={formConf}
                onChange={(e) => setFormConf(e.target.value as CommitteeConfidenceLevel)}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2.5 py-1.5 rounded-lg focus:outline-none"
              >
                <option value="Very High">Very High (95% Weight)</option>
                <option value="High">High (80% Weight)</option>
                <option value="Medium">Medium (60% Weight)</option>
                <option value="Low">Low (40% Weight)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Specialist Summary Narrative Override</label>
            <textarea
              required
              rows={2}
              value={formSummary}
              onChange={(e) => setFormSummary(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-950/40 hover:bg-emerald-950/60 border border-emerald-900/50 text-emerald-400 font-bold font-mono text-[10px] uppercase py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Inject Override & Re-align Committee</span>
          </button>
        </form>
      )}

      {/* Core Readouts Block */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Left Column: Summary and Core Vote Info (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-zinc-950 border border-zinc-900/60 p-4 rounded-2xl space-y-3 flex flex-col justify-between h-full">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-zinc-500 uppercase font-mono tracking-wider block">Scope of Analysis</span>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                {analyst.responsibility}
              </p>
            </div>

            <div className="space-y-2 border-t border-zinc-900/80 pt-3">
              <span className="text-[10px] font-bold text-zinc-500 uppercase font-mono tracking-wider block">Specialist Verdict</span>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-mono font-black uppercase px-2.5 py-1 rounded border ${getRecStyles(analyst.recommendation)}`}>
                  {analyst.recommendation}
                </span>
                <span className="text-[10px] font-mono text-zinc-400 font-bold">
                  ({analyst.confidence} Confidence)
                </span>
              </div>
            </div>

            <div className="text-[10px] text-zinc-500 font-mono border-t border-zinc-900/80 pt-3 flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-zinc-600" />
              <span>Verifiable Trace Updated: {new Date(analyst.lastUpdated).toLocaleTimeString()}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed summary narrative (7 cols) */}
        <div className="md:col-span-7 space-y-3">
          <div className="bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl space-y-2">
            <span className="text-[10px] font-bold text-zinc-400 font-mono uppercase tracking-wider block">SPECIALIST EVIDENCE SYNOPSIS</span>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {analyst.evaluationSummary}
            </p>
          </div>
        </div>

      </div>

      {/* Detailed Lists: Evidence + Risks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-zinc-900/50 pt-4">
        
        {/* Supporting Evidence */}
        <div className="bg-zinc-950/20 border border-zinc-900 p-3 rounded-2xl space-y-2">
          <span className="text-[9px] font-bold text-emerald-400 font-mono uppercase tracking-wider block">Supporting Evidence</span>
          <div className="space-y-1.5">
            {analyst.supportingEvidence.map((item, idx) => (
              <div key={idx} className="flex items-start gap-1.5 text-[11px] text-zinc-300">
                <span className="text-emerald-500 mt-1">•</span>
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Counter Evidence */}
        <div className="bg-zinc-950/20 border border-zinc-900 p-3 rounded-2xl space-y-2">
          <span className="text-[9px] font-bold text-amber-500 font-mono uppercase tracking-wider block">Counterarguments</span>
          <div className="space-y-1.5">
            {analyst.counterEvidence.length === 0 ? (
              <p className="text-[10px] text-zinc-500 italic font-mono">No counterarguments logged</p>
            ) : (
              analyst.counterEvidence.map((item, idx) => (
                <div key={idx} className="flex items-start gap-1.5 text-[11px] text-zinc-300">
                  <span className="text-amber-500 mt-1">•</span>
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Risks */}
        <div className="bg-zinc-950/20 border border-zinc-900 p-3 rounded-2xl space-y-2">
          <span className="text-[9px] font-bold text-rose-400 font-mono uppercase tracking-wider block">Isolated Risk Factors</span>
          <div className="space-y-1.5">
            {analyst.risks.map((item, idx) => (
              <div key={idx} className="flex items-start gap-1.5 text-[11px] text-zinc-300">
                <span className="text-rose-500 mt-1">•</span>
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Domain Integration Hooks */}
      <div className="border-t border-zinc-900 pt-4">
        <span className="text-[10px] font-bold text-zinc-500 font-mono uppercase block mb-2">Connected Platform Telemetry Layers</span>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          {/* Related Signals */}
          <div className="p-2.5 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1">
            <span className="text-[8px] font-mono text-zinc-500 uppercase font-bold block">Signals Ledger Ref</span>
            <div className="flex flex-wrap gap-1.5">
              {analyst.relatedSignals.length === 0 ? (
                <span className="text-[9px] text-zinc-600 font-mono italic">No direct signals linked</span>
              ) : (
                analyst.relatedSignals.map(sig => (
                  <span key={sig} className="text-[9px] font-mono bg-blue-950/30 text-blue-400 border border-blue-900/40 px-1.5 py-0.5 rounded">
                    {sig}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Related Recovery */}
          <div className="p-2.5 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1">
            <span className="text-[8px] font-mono text-zinc-500 uppercase font-bold block">Recovery Intelligence Ref</span>
            <div className="flex flex-wrap gap-1.5">
              {analyst.relatedRecovery.length === 0 ? (
                <span className="text-[9px] text-zinc-600 font-mono italic">No recovery elements linked</span>
              ) : (
                analyst.relatedRecovery.map(rec => (
                  <span key={rec} className="text-[9px] font-mono bg-purple-950/30 text-purple-400 border border-purple-900/40 px-1.5 py-0.5 rounded">
                    {rec}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Related Knowledge events */}
          <div className="p-2.5 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1">
            <span className="text-[8px] font-mono text-zinc-500 uppercase font-bold block">Knowledge & Memory Event Ref</span>
            <div className="flex flex-wrap gap-1.5">
              {analyst.relatedKnowledge.length === 0 ? (
                <span className="text-[9px] text-zinc-600 font-mono italic">No knowledge events linked</span>
              ) : (
                analyst.relatedKnowledge.map(ke => (
                  <span key={ke} className="text-[9px] font-mono bg-emerald-950/30 text-emerald-400 border border-emerald-900/40 px-1.5 py-0.5 rounded">
                    {ke}
                  </span>
                ))
              )}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
