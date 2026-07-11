/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useSignals } from '../hooks/useSignals';
import { SignalScoreCardPanel } from './SignalScoreCardPanel';
import { SignalDetailView } from './SignalDetailView';
import { 
  Radio, Search, Filter, AlertTriangle, ArrowRight, 
  HelpCircle, Sparkles, LayoutGrid, Clipboard, Calendar, 
  CheckCircle2, Info, Layers, RefreshCw, Star
} from 'lucide-react';
import { SignalObject, SignalCategory, SignalStatus, SignalStrength, SignalImportance } from '../types/signals.types';

export default function SignalsDashboardView() {
  const {
    filteredSignals,
    scoreCard,
    selectedSignalId,
    searchQuery,
    selectedStockId,
    selectedCategory,
    selectedStrength,
    selectedStatus,
    selectedImportance,
    setSelectedSignalId,
    setSearchQuery,
    setFilterStockId,
    setFilterCategory,
    setFilterStrength,
    setFilterStatus,
    setFilterImportance,
    resetFilters,
    signals,
    marketSentiment,
    portfolioPurityRatio,
    hasCriticalPortfolioThreats
  } = useSignals();

  // Highlight widgets
  const criticalSignals = signals.filter(s => s.isActive && s.importance === 'Critical').slice(0, 3);
  const newSignals = [...signals].sort((a, b) => b.timestamp - a.timestamp).slice(0, 3);
  const expiringSoon = signals.filter(s => s.isActive && (s.expiryDate - Date.now() < 3600 * 1000 * 24 * 30)).slice(0, 3);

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

  const getStrengthBadgeColor = (strength: SignalStrength) => {
    switch (strength) {
      case 'Very Strong':
        return 'text-emerald-400 border-emerald-950/50 bg-emerald-950/20';
      case 'Strong':
        return 'text-indigo-400 border-indigo-950/50 bg-indigo-950/20';
      case 'Moderate':
        return 'text-amber-400 border-amber-950/50 bg-amber-950/20';
      default:
        return 'text-zinc-500 border-zinc-900 bg-zinc-900/40';
    }
  };

  const getImportanceColor = (imp: SignalImportance) => {
    switch (imp) {
      case 'Critical':
        return 'text-red-400 bg-red-950/30 border-red-900/30';
      case 'High':
        return 'text-orange-400 bg-orange-950/20 border-orange-900/20';
      case 'Medium':
        return 'text-indigo-400 bg-indigo-950/20 border-indigo-900/20';
      default:
        return 'text-zinc-500 bg-zinc-900 border-zinc-850';
    }
  };

  const isFiltersActive = 
    selectedStockId !== 'ALL' || 
    selectedCategory !== 'ALL' || 
    selectedStrength !== 'ALL' || 
    selectedStatus !== 'ALL' || 
    selectedImportance !== 'ALL' || 
    searchQuery !== '';

  if (selectedSignalId) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <SignalDetailView 
          signalId={selectedSignalId} 
          onBack={() => setSelectedSignalId(null)} 
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-6 animate-fade-in">
      {/* Page Main Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-emerald-400 animate-pulse shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400 font-mono">
              Event-Driven Telemetry Plane
            </span>
          </div>
          <h1 className="text-3xl font-bold text-zinc-100 tracking-tight mt-1">
            Real-Time Signals Engine
          </h1>
          <p className="text-xs text-zinc-400 mt-1 font-sans">
            Modular diagnostics ingested continuously from audited filings, corporate action logs, and price telemetry.
          </p>
        </div>

        {/* Informative Status Badge */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>Telemetry Bus: Active</span>
          </div>
          <div className="text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span>Market Mood: </span>
            <span className={`font-bold ${
              marketSentiment.sentiment === 'Bullish' ? 'text-emerald-400' :
              marketSentiment.sentiment === 'Bearish' ? 'text-red-400' : 'text-zinc-300'
            }`}>
              {marketSentiment.sentiment} ({Math.round(marketSentiment.ratio * 100)}%)
            </span>
          </div>
        </div>
      </div>

      {/* Flagship score cards calculated live */}
      <SignalScoreCardPanel 
        scoreCard={scoreCard} 
        onClearFilters={resetFilters} 
        isFiltered={isFiltersActive} 
      />

      {/* Main Grid: Filters & Lists on Left, Special Sidebars on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left main pane (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Advanced Multi-Parametric Filtering Bar */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b border-zinc-850 pb-2.5">
              <Filter className="w-4 h-4 text-emerald-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
                Parametric Filters
              </h3>
            </div>

            {/* Global text search */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search signals by company ticker, category, keyword or tags (e.g., debt, rsi, CPO)..."
                className="w-full bg-zinc-950 border border-zinc-850 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-750"
              />
            </div>

            {/* Structured Select parameters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {/* Asset Stock selector */}
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Stock Portfolio</label>
                <select
                  value={selectedStockId}
                  onChange={(e) => setFilterStockId(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 text-zinc-300 rounded-lg p-2 focus:outline-none focus:border-zinc-700 font-mono"
                >
                  <option value="ALL">All Assets</option>
                  <option value="DANGCEM">DANGCEM</option>
                  <option value="MTNN">MTNN</option>
                  <option value="BUAFOODS">BUAFOODS</option>
                  <option value="JAIZBANK">JAIZBANK</option>
                  <option value="NASCON">NASCON</option>
                  <option value="OKOMUOIL">OKOMUOIL</option>
                  <option value="PORTFOLIO">PORTFOLIO</option>
                </select>
              </div>

              {/* Category Selector */}
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 text-zinc-300 rounded-lg p-2 focus:outline-none focus:border-zinc-700 font-mono"
                >
                  <option value="ALL">All Categories</option>
                  <option value="Fundamental">Fundamental</option>
                  <option value="Technical">Technical</option>
                  <option value="Portfolio">Portfolio</option>
                  <option value="News">News</option>
                  <option value="Valuation">Valuation</option>
                  <option value="Risk">Risk</option>
                  <option value="Shariah">Shariah</option>
                  <option value="Macro">Macro</option>
                  <option value="Growth">Growth</option>
                  <option value="Corporate Actions">Corporate Actions</option>
                </select>
              </div>

              {/* Strength Selector */}
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Strength</label>
                <select
                  value={selectedStrength}
                  onChange={(e) => setFilterStrength(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 text-zinc-300 rounded-lg p-2 focus:outline-none focus:border-zinc-700 font-mono"
                >
                  <option value="ALL">All Strengths</option>
                  <option value="Very Strong">Very Strong</option>
                  <option value="Strong">Strong</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Weak">Weak</option>
                </select>
              </div>

              {/* Status Selector */}
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 text-zinc-300 rounded-lg p-2 focus:outline-none focus:border-zinc-700 font-mono"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="Positive">Positive</option>
                  <option value="Negative">Negative</option>
                  <option value="Neutral">Neutral</option>
                  <option value="Emerging">Emerging</option>
                  <option value="Weakening">Weakening</option>
                  <option value="Expired">Expired</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active Signals List Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 text-emerald-400" />
                Active Signals Registry ({filteredSignals.length})
              </h3>
              <span className="text-[10px] text-zinc-500 font-mono uppercase">Click signal card for evidence audit</span>
            </div>

            {filteredSignals.length === 0 ? (
              <div className="bg-zinc-900 border border-zinc-800 p-12 text-center rounded-2xl text-xs text-zinc-500">
                <AlertTriangle className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
                <p className="font-semibold text-zinc-400">No active signals found matching current filter bounds.</p>
                <button
                  onClick={resetFilters}
                  className="mt-3 text-indigo-400 hover:text-indigo-300 underline font-bold"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredSignals.map((signal) => (
                  <div
                    key={signal.id}
                    onClick={() => setSelectedSignalId(signal.id)}
                    className="bg-zinc-900 hover:bg-zinc-850/60 border border-zinc-800 hover:border-zinc-700 p-5 rounded-2xl shadow-sm transition-all duration-300 cursor-pointer group relative overflow-hidden"
                  >
                    {/* Visual left bar color-coded by Type */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                      signal.signalType === 'Positive' ? 'bg-emerald-500' :
                      signal.signalType === 'Negative' ? 'bg-red-500' : 'bg-zinc-600'
                    }`} />

                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="font-extrabold font-mono text-zinc-100 text-xs tracking-wide bg-zinc-950 px-2.5 py-0.5 rounded border border-zinc-850">
                            {signal.stockId}
                          </span>
                          <h4 className="text-sm font-bold text-zinc-300 group-hover:text-zinc-100 transition-colors">
                            {signal.signalName}
                          </h4>
                        </div>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                          {signal.signalCategory} • {signal.sourceType}
                        </p>
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[9px] font-bold uppercase font-mono px-2 py-0.5 rounded border tracking-wider ${getStatusColor(signal.status)}`}>
                          {signal.status}
                        </span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded border font-mono ${getStrengthBadgeColor(signal.strength)}`}>
                          {signal.strength}
                        </span>
                        <span className={`text-[9px] font-semibold px-2 py-0.5 rounded border uppercase ${getImportanceColor(signal.importance)}`}>
                          {signal.importance}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-400 mt-3 font-normal leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-850/40">
                      {signal.summary}
                    </p>

                    {/* Tags & timeline indicators */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3.5 border-t border-zinc-850 text-[10px] font-mono text-zinc-500">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {signal.tags.map((tag) => (
                          <span key={tag} className="bg-zinc-950 px-2 py-0.5 rounded border border-zinc-850 text-[9px] text-zinc-400 font-semibold">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <span>Updated: {new Date(signal.lastUpdated).toLocaleDateString()}</span>
                        {signal.relationships && signal.relationships.length > 0 && (
                          <span className="text-indigo-400 bg-indigo-950/20 px-1.5 py-0.5 rounded border border-indigo-900/20 font-bold">
                            {signal.relationships.length} Rel
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right sidebar widgets column (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Critical Alarm alerts */}
          {hasCriticalPortfolioThreats && (
            <div className="bg-red-950/15 border border-red-900/30 p-5 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-red-900/20 text-[9px] text-red-400 px-2 py-0.5 rounded-bl-lg font-mono">
                RISK COMPLIANCE TRIGGER
              </div>
              <div className="flex items-center gap-2 text-red-400 font-bold mb-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <h4 className="text-xs uppercase tracking-wider">Critical Portfolio Alert</h4>
              </div>
              <p className="text-xs text-zinc-400 leading-normal">
                Single-asset concentration rules have been breached on active client holdings. Manual audit override or gradual rebalancing is highly suggested.
              </p>
            </div>
          )}

          {/* Important Signals Today widget */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200 border-b border-zinc-850 pb-2 flex items-center gap-1.5">
              <Star className="w-4 h-4 text-emerald-400 shrink-0" />
              High Importance Signals Today
            </h3>

            <div className="space-y-3">
              {criticalSignals.map((s) => (
                <div 
                  key={s.id} 
                  onClick={() => setSelectedSignalId(s.id)}
                  className="bg-zinc-950 p-3 rounded-xl border border-zinc-850/60 hover:border-zinc-700 cursor-pointer transition-all text-xs"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-extrabold text-[9px] font-mono bg-zinc-900 px-2 py-0.5 rounded border border-zinc-850 text-zinc-300">
                      {s.stockId}
                    </span>
                    <span className="text-[9px] font-bold text-red-400 font-mono">CRITICAL</span>
                  </div>
                  <p className="font-bold text-zinc-300 group-hover:text-zinc-100">{s.signalName}</p>
                  <p className="text-[11px] text-zinc-500 mt-1 line-clamp-2 leading-normal">{s.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Latest telemetry updates */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200 border-b border-zinc-850 pb-2 flex items-center gap-1.5">
              <RefreshCw className="w-4 h-4 text-indigo-400 shrink-0" />
              Latest Telemetry Updates
            </h3>

            <div className="space-y-3">
              {newSignals.map((s) => (
                <div 
                  key={s.id} 
                  onClick={() => setSelectedSignalId(s.id)}
                  className="bg-zinc-950 p-3 rounded-xl border border-zinc-850/60 hover:border-zinc-700 cursor-pointer transition-all text-xs"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-[9px] font-mono text-zinc-400 bg-zinc-900 px-1.5 py-0.2 rounded">
                      {s.stockId}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {new Date(s.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="font-semibold text-zinc-300 line-clamp-1">{s.signalName}</p>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase mt-1">{s.signalCategory}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Expiring Signals widget */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200 border-b border-zinc-850 pb-2 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-orange-400 shrink-0" />
              Expiring Soon (Validity Bound)
            </h3>

            <div className="space-y-3">
              {expiringSoon.length === 0 ? (
                <p className="text-[11px] text-zinc-500">All signals hold long-range temporal validity.</p>
              ) : (
                expiringSoon.map((s) => (
                  <div 
                    key={s.id} 
                    onClick={() => setSelectedSignalId(s.id)}
                    className="bg-zinc-950 p-3 rounded-xl border border-zinc-850/60 hover:border-zinc-700 cursor-pointer transition-all text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-[9px] font-mono text-zinc-400 bg-zinc-900 px-1.5 py-0.2 rounded">
                        {s.stockId}
                      </span>
                      <span className="text-[9px] text-orange-400 font-bold font-mono">EXPIRING</span>
                    </div>
                    <p className="font-semibold text-zinc-300 line-clamp-1">{s.signalName}</p>
                    <p className="text-[10px] text-zinc-500 mt-1 font-mono">Valid thru: {new Date(s.expiryDate).toLocaleDateString()}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
