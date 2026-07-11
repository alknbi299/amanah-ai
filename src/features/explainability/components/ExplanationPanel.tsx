/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ExplanationObject } from '../types/explainability.types';
import { Compass, HelpCircle, ShieldAlert, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';

interface ExplanationPanelProps {
  explanation: ExplanationObject;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ explanation }) => {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 space-y-6">
      {/* Top Header & Confidence Block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-850 pb-4">
        <div>
          <span className="text-[10px] font-bold font-mono uppercase tracking-widest text-emerald-400">
            {explanation.entityType} Core
          </span>
          <h3 className="text-base font-bold text-zinc-100 tracking-tight mt-1">{explanation.title}</h3>
        </div>

        {/* Confidence Progress Meter */}
        <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-2xl flex items-center gap-3.5 w-full sm:w-auto font-mono">
          <div>
            <span className="text-[9px] text-zinc-500 uppercase tracking-wider block font-bold">Trace Confidence</span>
            <span className="text-xs text-zinc-200 font-black mt-0.5 block">{explanation.confidence}</span>
          </div>
          <div className="w-20 bg-zinc-950 rounded-full h-2 overflow-hidden border border-zinc-800 shrink-0">
            <div 
              className={`h-full rounded-full ${
                explanation.confidence === 'Very High' 
                  ? 'bg-emerald-400 w-[95%]' 
                  : explanation.confidence === 'High' 
                  ? 'bg-indigo-400 w-[80%]' 
                  : 'bg-amber-400 w-[55%]'
              }`} 
            />
          </div>
        </div>
      </div>

      {/* Summary Bullet Banner */}
      <div className="bg-zinc-900 border border-zinc-850 p-4.5 rounded-2xl space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-200">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Core Summary Narrative</span>
        </div>
        <p className="text-xs text-zinc-300 leading-relaxed font-sans">{explanation.summary}</p>
      </div>

      {/* Why? / Why Not? / Assumptions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Why? (Supporting Evidence) */}
        <div className="bg-zinc-900/40 border border-zinc-850 p-4.5 rounded-2xl space-y-3.5">
          <div className="flex items-center gap-1.5 border-b border-zinc-850 pb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">
              Why? (Support)
            </span>
          </div>
          <ul className="space-y-2.5">
            {explanation.supportingEvidence.slice(0, 3).map((item, index) => (
              <li key={index} className="flex gap-2 items-start text-[11px] text-zinc-300 font-sans leading-relaxed">
                <span className="w-1 h-1 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Why Not? (Friction / Negative Factors) */}
        <div className="bg-zinc-900/40 border border-zinc-850 p-4.5 rounded-2xl space-y-3.5">
          <div className="flex items-center gap-1.5 border-b border-zinc-850 pb-2">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            <span className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-widest">
              Why Not? (Friction)
            </span>
          </div>
          <ul className="space-y-2.5">
            {explanation.counterEvidence.slice(0, 2).map((item, index) => (
              <li key={index} className="flex gap-2 items-start text-[11px] text-zinc-300 font-sans leading-relaxed">
                <span className="w-1 h-1 rounded-full bg-red-400 shrink-0 mt-1.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Assumptions & Integrity Boundaries */}
        <div className="bg-zinc-900/40 border border-zinc-850 p-4.5 rounded-2xl space-y-3.5">
          <div className="flex items-center gap-1.5 border-b border-zinc-850 pb-2">
            <Compass className="w-4 h-4 text-indigo-400 shrink-0" />
            <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">
              Assumptions
            </span>
          </div>
          <ul className="space-y-2.5">
            {explanation.assumptions.slice(0, 2).map((item, index) => (
              <li key={index} className="flex gap-2 items-start text-[11px] text-zinc-300 font-sans leading-relaxed">
                <span className="w-1 h-1 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Missing Information & Metadata Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-zinc-850/50">
        
        {/* Missing Information Alert Box */}
        <div className="bg-zinc-900/30 border border-zinc-850 rounded-xl p-3.5 flex items-start gap-3">
          <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-bold text-amber-500 uppercase tracking-wider block">
              Awaiting Certified Information Coverage Gaps
            </span>
            <ul className="space-y-1 text-[10px] text-zinc-400 font-sans leading-relaxed">
              {explanation.missingInformation.map((info, idx) => (
                <li key={idx} className="flex gap-1.5 items-center">
                  <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                  <span>{info}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Metadata Specs Panel */}
        <div className="bg-zinc-900/20 border border-zinc-850/40 rounded-xl p-3.5 grid grid-cols-2 gap-4 font-mono text-[10px] text-zinc-500 items-center">
          <div>
            <span className="text-zinc-500 block font-bold">Audit Version</span>
            <span className="text-zinc-300 font-semibold block mt-0.5">{explanation.version}</span>
          </div>
          <div>
            <span className="text-zinc-500 block font-bold">Review Expiry Date</span>
            <span className="text-zinc-300 font-semibold block mt-0.5">{new Date(explanation.reviewDate).toLocaleDateString()}</span>
          </div>
          <div>
            <span className="text-zinc-500 block font-bold">Active Signals Linked</span>
            <span className="text-indigo-400 font-semibold block mt-0.5">{explanation.signalReferences.join(', ')}</span>
          </div>
          <div>
            <span className="text-zinc-500 block font-bold">Continuous Audit Track</span>
            <span className="text-emerald-400 font-semibold block mt-0.5">Active</span>
          </div>
        </div>

      </div>

    </div>
  );
};
