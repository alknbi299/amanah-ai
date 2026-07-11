/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSignals } from '../hooks/useSignals';
import { SignalObject, SignalStatus, SignalStrength } from '../types/signals.types';
import { 
  ArrowLeft, Calendar, FileText, Share2, AlertTriangle, 
  Sparkles, ShieldCheck, CheckCircle2, History, GitBranch,
  CornerDownRight, RefreshCw, XCircle, ChevronRight
} from 'lucide-react';

interface SignalDetailViewProps {
  signalId: string;
  onBack: () => void;
}

export function SignalDetailView({ signalId, onBack }: SignalDetailViewProps) {
  const { 
    signals,
    triggerSignalExpiry, 
    addSignalHistory,
    getOutgoingRelationships, 
    getIncomingRelationships, 
    getNetRelationshipInfluence 
  } = useSignals();

  const signal = signals.find(s => s.id === signalId);
  const [overrideStatus, setOverrideStatus] = useState<SignalStatus | ''>('');
  const [overrideStrength, setOverrideStrength] = useState<SignalStrength | ''>('');
  const [overrideReason, setOverrideReason] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  if (!signal) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">
        <p className="text-zinc-400">Signal not found in active telemetry registry.</p>
        <button onClick={onBack} className="mt-4 px-4 py-2 bg-zinc-800 text-zinc-200 rounded-lg hover:bg-zinc-700 transition-colors text-xs font-semibold">
          Return to Dashboard
        </button>
      </div>
    );
  }

  const outgoingRel = getOutgoingRelationships(signal.id);
  const incomingRel = getIncomingRelationships(signal.id);
  const netInfluence = getNetRelationshipInfluence(signal.id);

  const getStatusColor = (status: SignalStatus) => {
    switch (status) {
      case 'Positive':
        return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/40';
      case 'Negative':
        return 'text-red-400 bg-red-950/40 border-red-900/40';
      case 'Neutral':
        return 'text-zinc-300 bg-zinc-800/40 border-zinc-700/50';
      case 'Emerging':
        return 'text-blue-400 bg-blue-950/40 border-blue-900/30';
      case 'Weakening':
        return 'text-amber-400 bg-amber-950/40 border-amber-900/30';
      case 'Inactive':
        return 'text-zinc-500 bg-zinc-900 border-zinc-850';
      case 'Expired':
        return 'text-orange-400 bg-orange-950/20 border-orange-900/20';
      default:
        return 'text-zinc-400 bg-zinc-900 border-zinc-800';
    }
  };

  const getStrengthColor = (strength: SignalStrength) => {
    switch (strength) {
      case 'Very Strong':
        return 'text-emerald-400 border-emerald-900 bg-emerald-950/20';
      case 'Strong':
        return 'text-blue-400 border-blue-900 bg-blue-950/20';
      case 'Moderate':
        return 'text-amber-400 border-amber-900 bg-amber-950/20';
      default:
        return 'text-zinc-500 border-zinc-800 bg-zinc-900';
    }
  };

  const handleApplyOverride = (e: React.FormEvent) => {
    e.preventDefault();
    if (!overrideStatus && !overrideStrength) return;

    const newStatus = overrideStatus || signal.status;
    const newStrength = overrideStrength || signal.strength;
    const reason = overrideReason || 'Manual state modification triggered in local sandbox.';

    addSignalHistory(signal.id, newStatus, newStrength, undefined, reason);
    setSuccessMessage('Signal history updated successfully!');
    setOverrideStatus('');
    setOverrideStrength('');
    setOverrideReason('');
    
    setTimeout(() => {
      setSuccessMessage('');
    }, 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Back & Breadcrumb header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-400 hover:text-zinc-200 transition-colors text-xs font-semibold bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 px-3 py-1.5 rounded-lg"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Signals Board
        </button>

        <div className="flex items-center gap-2">
          {signal.isActive ? (
            <span className="flex items-center gap-1.5 text-[10px] bg-emerald-950/40 text-emerald-400 px-2.5 py-1 rounded-md border border-emerald-900/40 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              TELEMETRY LOGS LIVE
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-[10px] bg-zinc-950 text-zinc-500 px-2.5 py-1 rounded-md border border-zinc-850 font-mono">
              <XCircle className="w-3 h-3 text-zinc-600" />
              SIGNAL EXPIRED / HISTORIC
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Column: In-depth metrics, description and evidence ledger */}
        <div className="lg:col-span-8 space-y-6">
          {/* Hero Signal Header */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <FileText className="w-32 h-32 text-zinc-100" />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="font-extrabold font-mono text-zinc-100 text-xs tracking-wide bg-zinc-950 px-2.5 py-1 rounded border border-zinc-800">
                {signal.stockId}
              </span>
              <span className="text-[10px] font-semibold text-zinc-400 bg-zinc-950 px-2.5 py-1 rounded border border-zinc-850/80 uppercase tracking-wider">
                {signal.signalCategory} Signal
              </span>
              <span className={`text-[10px] font-bold uppercase font-mono px-2.5 py-0.5 rounded border tracking-wider ${getStatusColor(signal.status)}`}>
                {signal.status}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border font-mono ${getStrengthColor(signal.strength)}`}>
                {signal.strength} Strength
              </span>
            </div>

            <h2 className="text-2xl font-bold text-zinc-100 tracking-tight">
              {signal.signalName}
            </h2>
            <p className="text-sm text-zinc-300 mt-2 font-medium leading-relaxed">
              {signal.summary}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-850 text-xs text-zinc-400">
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Importance</span>
                <span className={`font-semibold mt-1 block uppercase ${
                  signal.importance === 'Critical' ? 'text-red-400' :
                  signal.importance === 'High' ? 'text-orange-400' : 'text-zinc-300'
                }`}>{signal.importance}</span>
              </div>
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Trend Profile</span>
                <span className="text-zinc-300 font-semibold mt-1 block">{signal.trend}</span>
              </div>
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Engine Weight</span>
                <span className="text-zinc-300 font-mono font-bold mt-1 block">{(signal.weight * 100).toFixed(0)}% Impact</span>
              </div>
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Updated</span>
                <span className="text-zinc-300 font-semibold mt-1 block">
                  {new Date(signal.lastUpdated).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* Deep Analysis & Narrative */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-100 border-b border-zinc-850 pb-2">
              Detailed Intelligence Narrative
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-normal">
              {signal.description}
            </p>

            {/* Impact Splits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-850">
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850/60">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                  Positive Strategic Impact
                </span>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {signal.positiveImpact}
                </p>
              </div>

              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850/60">
                <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider block mb-1">
                  Potential Risk Frictions
                </span>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {signal.negativeImpact}
                </p>
              </div>
            </div>
          </div>

          {/* Evidence Ledger / Citation Trail */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-400" />
                Evidentiary Citation Trail
              </h3>
              <span className="text-[10px] text-zinc-500 font-mono uppercase">Audit Ready</span>
            </div>

            <div className="space-y-3">
              {signal.evidence.map((note, index) => (
                <div key={index} className="flex items-start gap-3 bg-zinc-950 p-3 rounded-lg border border-zinc-850/40">
                  <span className="font-mono text-xs text-emerald-500 font-bold bg-emerald-950/20 w-5 h-5 rounded flex items-center justify-center shrink-0 border border-emerald-900/30">
                    {index + 1}
                  </span>
                  <p className="text-xs text-zinc-300 font-normal leading-relaxed">
                    {note}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-3 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
              <span>Source: <strong className="text-zinc-300">{signal.source}</strong></span>
              <span>Classification: <strong className="text-zinc-300">{signal.sourceType}</strong></span>
            </div>
          </div>

          {/* Cognitive Integration Roadmap (Placeholders for Future AI) */}
          <div className="bg-zinc-950 border border-indigo-950/80 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-indigo-950/20 text-indigo-400 text-[9px] font-mono border-l border-b border-indigo-900 px-3 py-1 rounded-bl-lg">
              SYSTEMS ROUTING MATRIX
            </div>
            
            <div className="flex items-center gap-2 text-indigo-400 mb-3">
              <Sparkles className="w-4.5 h-4.5 text-indigo-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Future AI Integration & Committee Interface</h4>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              This signal is structured in compliance with the **Amanah Decision Engine schema**. In downstream modules (Sprints 7 & 8), this diagnostic will feed directly into the **Investment Committee Consensus Broker** and trigger **Recovery Intelligence** for distressed assets.
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px] text-zinc-500 font-mono">
              <div className="bg-zinc-900/40 border border-zinc-850 p-2.5 rounded-lg">
                <span className="block text-zinc-500">[Phase 7 Consumer]</span>
                <span className="text-zinc-300 font-semibold mt-1 block">Committee Personas Routing: YES</span>
              </div>
              <div className="bg-zinc-900/40 border border-zinc-850 p-2.5 rounded-lg">
                <span className="block text-zinc-500">[Phase 8 Auto-Alerts]</span>
                <span className="text-zinc-300 font-semibold mt-1 block">Real-time Push Gateway: MAPPED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Column: Signal Relationships, Historical Timelines, and Manual Simulation */}
        <div className="lg:col-span-4 space-y-6">
          {/* Relationship Map */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-2 border-b border-zinc-850 pb-2">
              <GitBranch className="w-4 h-4 text-emerald-400" />
              Signal Relationships
            </h3>

            {/* Outgoing relationships */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">
                Outgoing Impact
              </h4>
              {outgoingRel.length === 0 ? (
                <p className="text-[11px] text-zinc-500 font-normal">This signal does not actively govern outer nodes.</p>
              ) : (
                outgoingRel.map((rel, index) => (
                  <div key={index} className="bg-zinc-950 p-3 rounded-lg border border-zinc-850/60 text-xs">
                    <div className="flex items-center gap-2 text-indigo-400 font-bold mb-1.5 uppercase text-[9px] font-mono">
                      <span>{rel.relationType}</span>
                      <ChevronRight className="w-3 h-3" />
                      <span className="text-zinc-500">ID: {rel.targetSignalId}</span>
                    </div>
                    <p className="text-zinc-400 leading-normal">{rel.description}</p>
                  </div>
                ))
              )}
            </div>

            {/* Incoming relationships */}
            <div className="space-y-3 pt-3 border-t border-zinc-850">
              <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">
                Incoming Influence
              </h4>
              {incomingRel.length === 0 ? (
                <p className="text-[11px] text-zinc-500 font-normal">No physical parameters feed into this signal.</p>
              ) : (
                incomingRel.map((item, index) => (
                  <div key={index} className="bg-zinc-950 p-3 rounded-lg border border-zinc-850/60 text-xs">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-extrabold text-[9px] text-zinc-300 font-mono bg-zinc-900 px-1.5 py-0.5 rounded">
                        {item.sourceSignal.stockId}
                      </span>
                      <span className="text-[9px] font-mono text-emerald-400 uppercase font-semibold">
                        {item.relationship.relationType}
                      </span>
                    </div>
                    <p className="text-zinc-300 font-bold text-[11px]">{item.sourceSignal.signalName}</p>
                    <p className="text-zinc-500 text-[10px] mt-1 leading-normal">{item.relationship.description}</p>
                  </div>
                ))
              )}
            </div>

            {/* Net Influence Calculation preview */}
            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850/60 text-[11px] flex justify-between font-mono text-zinc-400">
              <span>Supports Balance: <strong className="text-emerald-400">+{netInfluence.supportFactor}</strong></span>
              <span>Reduces Balance: <strong className="text-red-400">-{netInfluence.opposingFactor}</strong></span>
            </div>
          </div>

          {/* Historical Timeline tracking */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-2 border-b border-zinc-850 pb-2">
              <History className="w-4 h-4 text-emerald-400" />
              Signal History Timeline
            </h3>

            <div className="relative pl-4 border-l border-zinc-800 space-y-4">
              {signal.historicalValues.map((h, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-zinc-900" />
                  
                  <div className="text-xs">
                    <span className="text-[10px] font-mono text-zinc-500">
                      {new Date(h.timestamp).toLocaleDateString()} • {new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded border font-mono ${getStatusColor(h.status)}`}>
                        {h.status}
                      </span>
                      <span className="text-[11px] text-zinc-200 font-semibold">{h.strength}</span>
                      {h.value && (
                        <span className="text-[10px] font-mono text-zinc-400 bg-zinc-950 px-1 py-0.2 rounded border border-zinc-850">
                          {h.value}
                        </span>
                      )}
                    </div>
                    {h.reason && (
                      <p className="text-[11px] text-zinc-400 font-normal mt-1 leading-relaxed">
                        {h.reason}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sandbox Overrides Panel (Manual Simulation) */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-1.5">
                <RefreshCw className="w-4 h-4 text-emerald-400" />
                Sandbox State Override
              </h3>
              <span className="text-[9px] bg-indigo-950 text-indigo-300 font-mono px-1.5 py-0.5 rounded border border-indigo-900/40">
                Advisor Simulator
              </span>
            </div>

            <p className="text-[11px] text-zinc-400 leading-normal font-normal">
              Simulate market shifts by manually forcing status changes and logging the audited trace in the ledger below:
            </p>

            <form onSubmit={handleApplyOverride} className="space-y-3">
              <div>
                <label className="block text-[10px] text-zinc-400 uppercase font-bold tracking-wider mb-1">Target Status</label>
                <select
                  value={overrideStatus}
                  onChange={(e) => setOverrideStatus(e.target.value as any)}
                  className="w-full bg-zinc-950 text-xs text-zinc-300 border border-zinc-850 rounded-lg px-2.5 py-2 focus:outline-none focus:border-zinc-700 font-mono"
                >
                  <option value="">-- No Change --</option>
                  <option value="Positive">Positive</option>
                  <option value="Negative">Negative</option>
                  <option value="Neutral">Neutral</option>
                  <option value="Emerging">Emerging</option>
                  <option value="Weakening">Weakening</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Expired">Expired</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-zinc-400 uppercase font-bold tracking-wider mb-1">Target Strength</label>
                <select
                  value={overrideStrength}
                  onChange={(e) => setOverrideStrength(e.target.value as any)}
                  className="w-full bg-zinc-950 text-xs text-zinc-300 border border-zinc-850 rounded-lg px-2.5 py-2 focus:outline-none focus:border-zinc-700 font-mono"
                >
                  <option value="">-- No Change --</option>
                  <option value="Very Strong">Very Strong</option>
                  <option value="Strong">Strong</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Weak">Weak</option>
                  <option value="Very Weak">Very Weak</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-zinc-400 uppercase font-bold tracking-wider mb-1">Reason for Adjustment</label>
                <textarea
                  value={overrideReason}
                  onChange={(e) => setOverrideReason(e.target.value)}
                  placeholder="e.g. Audit of Q3 interim balance sheet parameters suggests immediate deleveraging."
                  rows={2}
                  className="w-full bg-zinc-950 text-xs text-zinc-300 placeholder-zinc-600 border border-zinc-850 rounded-lg px-2.5 py-2 focus:outline-none focus:border-zinc-700"
                />
              </div>

              {successMessage && (
                <p className="text-[10px] text-emerald-400 bg-emerald-950/20 px-2 py-1 rounded border border-emerald-900/20 font-mono">
                  {successMessage}
                </p>
              )}

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={!overrideStatus && !overrideStrength}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white rounded-lg px-3 py-2 text-xs font-bold transition-all"
                >
                  Apply State Overrides
                </button>
                <button
                  type="button"
                  onClick={() => triggerSignalExpiry(signal.id)}
                  className="bg-zinc-950 hover:bg-zinc-850 text-orange-400 border border-zinc-850 hover:border-zinc-750 rounded-lg px-2.5 py-2 text-xs font-semibold transition-all"
                >
                  Auto-Expire
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
