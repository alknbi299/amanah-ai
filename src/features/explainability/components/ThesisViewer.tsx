/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useExplainabilityStore } from '../store/explainability.store';
import { HoldingTheses } from '../types/explainability.types';
import { TrendingUp, TrendingDown, HelpCircle, CheckCircle2, ShieldAlert, FileText } from 'lucide-react';

interface ThesisViewerProps {
  thesisData: HoldingTheses | null;
}

export const ThesisViewer: React.FC<ThesisViewerProps> = ({ thesisData }) => {
  const { activeThesisTab, setActiveThesisTab } = useExplainabilityStore();

  if (!thesisData) {
    return (
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 text-center">
        <p className="text-xs text-zinc-500 italic">No investment thesis defined for this holding asset.</p>
      </div>
    );
  }

  const activeThesis = 
    activeThesisTab === 'bull' 
      ? thesisData.bullThesis 
      : activeThesisTab === 'bear' 
      ? thesisData.bearThesis 
      : thesisData.neutralThesis;

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-zinc-850 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 font-mono">
              Fiduciary Thesis Sandbox
            </span>
          </div>
          <h3 className="text-sm font-bold tracking-tight text-zinc-200 mt-1">
            Triple Thesis Screen ({thesisData.stockId})
          </h3>
        </div>

        {/* Confidence Badge */}
        <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded border ${
          activeThesis.confidence === 'Very High'
            ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/40'
            : activeThesis.confidence === 'High'
            ? 'bg-indigo-950/20 text-indigo-400 border-indigo-900/40'
            : 'bg-amber-950/20 text-amber-400 border-amber-900/40'
        }`}>
          {activeThesis.confidence} Confidence
        </span>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-2 bg-zinc-900 p-1 rounded-xl border border-zinc-850">
        <button
          onClick={() => setActiveThesisTab('bull')}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-bold font-mono uppercase tracking-wider transition-all ${
            activeThesisTab === 'bull'
              ? 'bg-zinc-950 text-emerald-400 border border-zinc-800'
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Bull Thesis</span>
        </button>

        <button
          onClick={() => setActiveThesisTab('bear')}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-bold font-mono uppercase tracking-wider transition-all ${
            activeThesisTab === 'bear'
              ? 'bg-zinc-950 text-red-400 border border-zinc-800'
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <TrendingDown className="w-3.5 h-3.5" />
          <span>Bear Thesis</span>
        </button>

        <button
          onClick={() => setActiveThesisTab('neutral')}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-bold font-mono uppercase tracking-wider transition-all ${
            activeThesisTab === 'neutral'
              ? 'bg-zinc-950 text-zinc-300 border border-zinc-800'
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5 text-zinc-400" />
          <span>Neutral Thesis</span>
        </button>
      </div>

      {/* Content */}
      <div className="bg-zinc-900/30 border border-zinc-850/60 p-4 rounded-2xl space-y-3">
        <div className="flex items-center gap-2">
          {activeThesisTab === 'bull' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
          {activeThesisTab === 'bear' && <ShieldAlert className="w-4 h-4 text-red-500" />}
          {activeThesisTab === 'neutral' && <HelpCircle className="w-4 h-4 text-zinc-400" />}
          <h4 className="text-xs font-bold text-zinc-100">{activeThesis.title}</h4>
        </div>

        <ul className="space-y-2.5 pl-1">
          {activeThesis.points.map((point, index) => (
            <li key={index} className="flex gap-2.5 items-start text-xs text-zinc-300 leading-relaxed font-sans">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${
                activeThesisTab === 'bull' 
                  ? 'bg-emerald-500' 
                  : activeThesisTab === 'bear' 
                  ? 'bg-red-500' 
                  : 'bg-zinc-400'
              }`} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Linked Sources Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-zinc-900/50 p-3 rounded-xl border border-zinc-850/50 text-[10px] font-mono">
        <span className="text-zinc-500 uppercase tracking-wider font-bold">Trace Sources Linked:</span>
        <div className="flex gap-2 flex-wrap">
          {activeThesis.evidenceSourceIds.map((sourceId) => (
            <span key={sourceId} className="bg-zinc-950 text-zinc-400 border border-zinc-800 px-2 py-0.5 rounded">
              {sourceId}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
