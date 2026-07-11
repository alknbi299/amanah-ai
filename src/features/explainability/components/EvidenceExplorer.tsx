/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useExplainabilityStore } from '../store/explainability.store';
import { EvidenceSource } from '../types/explainability.types';
import { Shield, Clock, Search, BookOpen, AlertCircle, Bookmark, Sparkles } from 'lucide-react';

interface EvidenceExplorerProps {
  evidenceSources: EvidenceSource[];
}

export const EvidenceExplorer: React.FC<EvidenceExplorerProps> = ({ evidenceSources }) => {
  const { searchQuery, setSearchQuery, selectedEvidenceSourceId, setSelectedEvidenceSourceId } = useExplainabilityStore();

  const filteredSources = evidenceSources.filter(source => {
    const query = searchQuery.toLowerCase();
    return (
      source.title.toLowerCase().includes(query) ||
      source.description.toLowerCase().includes(query) ||
      source.sourceType.toLowerCase().includes(query) ||
      (source.citationPlaceholder && source.citationPlaceholder.toLowerCase().includes(query))
    );
  });

  const selectedSource = evidenceSources.find(s => s.id === selectedEvidenceSourceId);

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 space-y-6">
      {/* Header and Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 font-mono">
              Evidence Explorer™
            </span>
          </div>
          <h3 className="text-sm font-bold tracking-tight text-zinc-200 mt-1">
            Dynamic Audit Trail & Credibility Citations
          </h3>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search audit trail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-1.5 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* List of Evidence Sources */}
        <div className="lg:col-span-7 space-y-3 max-h-[380px] overflow-y-auto pr-1">
          {filteredSources.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center bg-zinc-900/40 border border-zinc-800 border-dashed rounded-2xl">
              <AlertCircle className="w-6 h-6 text-zinc-600 mb-2" />
              <p className="text-xs text-zinc-400 font-medium">No citations match your search criteria.</p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-[10px] text-indigo-400 hover:underline mt-1 font-mono uppercase"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            filteredSources.map((source) => {
              const isSelected = source.id === selectedEvidenceSourceId;
              return (
                <div
                  key={source.id}
                  onClick={() => setSelectedEvidenceSourceId(source.id)}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-zinc-900 border-indigo-500 shadow-lg shadow-indigo-950/20'
                      : 'bg-zinc-900/40 border-zinc-850 hover:bg-zinc-900 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-1.5">
                    <span className="text-[10px] bg-zinc-950 border border-zinc-800 text-zinc-400 font-mono font-bold px-2 py-0.5 rounded uppercase">
                      {source.sourceType}
                    </span>
                    <span className={`text-[9px] font-bold font-mono px-1.5 py-0.5 rounded ${
                      source.confidence === 'Very High'
                        ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-900/40'
                        : source.confidence === 'High'
                        ? 'bg-indigo-950/30 text-indigo-400 border border-indigo-900/40'
                        : 'bg-amber-950/30 text-amber-400 border border-amber-900/40'
                    }`}>
                      {source.confidence} Confidence
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-zinc-100">{source.title}</h4>
                  <p className="text-[11px] text-zinc-400 line-clamp-2 mt-1 leading-relaxed font-sans">
                    {source.description}
                  </p>

                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-zinc-900 text-[10px] text-zinc-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(source.date).toLocaleDateString()}
                    </span>
                    <span className="text-indigo-400 font-bold">
                      {source.citationPlaceholder || 'Dynamic Citation Code'}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Evidence Detail Pane */}
        <div className="lg:col-span-5 bg-zinc-900/50 border border-zinc-850 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          {selectedSource ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-zinc-850 pb-3">
                <Bookmark className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                  Citation Verification File
                </span>
              </div>

              <div>
                <span className="text-[9px] text-zinc-500 uppercase tracking-wider block font-bold font-mono">Source Origin</span>
                <span className="text-xs text-zinc-300 font-bold block mt-1">{selectedSource.sourceType}</span>
              </div>

              <div>
                <span className="text-[9px] text-zinc-500 uppercase tracking-wider block font-bold font-mono">Assertion Title</span>
                <span className="text-xs text-zinc-100 font-bold block mt-1">{selectedSource.title}</span>
              </div>

              <div>
                <span className="text-[9px] text-zinc-500 uppercase tracking-wider block font-bold font-mono">Full Audit Description</span>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans mt-1.5">
                  {selectedSource.description}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-850/50 grid grid-cols-2 gap-3 text-[10px] font-mono">
                <div>
                  <span className="text-zinc-500 block font-bold">Trace Confidence</span>
                  <span className="text-emerald-400 font-extrabold block mt-0.5">{selectedSource.confidence}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block font-bold">Citable Document Reference</span>
                  <span className="text-indigo-400 font-bold block mt-0.5">{selectedSource.citationPlaceholder || 'N/A'}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-850/50 space-y-1.5">
                <span className="text-[9px] text-zinc-500 uppercase tracking-wider block font-bold font-mono">Future Citation Placeholder (Sprint 8)</span>
                <div className="bg-zinc-950 border border-zinc-850 rounded-xl p-2.5 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span className="text-[10px] text-zinc-400 leading-normal font-sans">
                    Future AI Agents will cite <strong className="text-zinc-300">{selectedSource.citationPlaceholder}</strong> to cross-verify compliance dynamically.
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center h-full">
              <BookOpen className="w-8 h-8 text-zinc-700 mb-3 animate-pulse" />
              <p className="text-xs text-zinc-500 font-medium font-sans">
                Select an evidence citation on the left to examine detailed origin facts and verifiable telemetry.
              </p>
            </div>
          )}

          {/* Footer badge */}
          <div className="text-[10px] text-zinc-500 font-mono text-center pt-4 border-t border-zinc-850/30 flex items-center justify-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-500" />
            <span>Fiduciary Integrity Certified Trail</span>
          </div>
        </div>
      </div>
    </div>
  );
};
