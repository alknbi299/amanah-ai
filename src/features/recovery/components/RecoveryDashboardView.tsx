/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useRecovery } from '../hooks/useRecovery';
import { RecoveryScoreCard } from './RecoveryScoreCard';
import { RecoveryDetailView } from './RecoveryDetailView';
import { 
  Compass, Search, Filter, AlertTriangle, ArrowRight, 
  HelpCircle, Sparkles, LayoutGrid, Clipboard, Calendar, 
  CheckCircle2, Info, Layers, RefreshCw, Star, BarChart2
} from 'lucide-react';

export default function RecoveryDashboardView() {
  const {
    filteredRecoveries,
    allRecoveries,
    selectedRecovery,
    selectedStockId,
    searchQuery,
    activeStageFilter,
    selectedSegment,
    setSelectedStockId,
    setSearchQuery,
    setActiveStageFilter,
    setSelectedSegment,
    resetFilters
  } = useRecovery();

  const getStageBadgeColor = (stage: string) => {
    switch (stage) {
      case 'Strong Uptrend':
      case 'Confirmed Recovery':
        return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/40';
      case 'Early Recovery':
        return 'text-blue-400 bg-blue-950/40 border-blue-900/30';
      case 'Possible Bottom Formation':
        return 'text-indigo-400 bg-indigo-950/40 border-indigo-900/45';
      case 'Weak Downtrend':
        return 'text-amber-400 bg-amber-950/40 border-amber-900/30';
      case 'Strong Downtrend':
        return 'text-red-400 bg-red-950/40 border-red-900/40';
      default:
        return 'text-zinc-400 bg-zinc-900 border-zinc-850';
    }
  };

  const isFiltersActive = 
    searchQuery !== '' || 
    activeStageFilter !== 'ALL' || 
    selectedSegment !== 'ALL';

  if (selectedStockId && selectedRecovery) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <RecoveryDetailView 
          stockId={selectedStockId} 
          onBack={() => setSelectedStockId(null)} 
        />
      </div>
    );
  }

  // Group recoveries for summary lists
  const highScores = [...allRecoveries].sort((a, b) => b.recoveryScore - a.recoveryScore).slice(0, 3);
  const emergingGroup = allRecoveries.filter(r => r.recoveryStage === 'Early Recovery' || r.recoveryStage === 'Possible Bottom Formation');

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-6 animate-fade-in">
      
      {/* Flagship Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-emerald-400 animate-pulse shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400 font-mono">
              Algorithmic Recovery Analysis Block
            </span>
          </div>
          <h1 className="text-3xl font-bold text-zinc-100 tracking-tight mt-1">
            Recovery Intelligence™ Engine
          </h1>
          <p className="text-xs text-zinc-400 mt-1 font-sans">
            Evidence-based probability tracing designed to evaluate the strength and stage of asset recovery patterns without predicting bottoms.
          </p>
        </div>

        {/* Global Warning Policy */}
        <div className="text-[10px] text-zinc-500 font-mono border border-zinc-800 bg-zinc-950 px-3 py-1.5 rounded-lg max-w-sm leading-normal">
          <span className="font-bold text-zinc-400">Policy warning:</span> The platform evaluates evidence probability. It never predicts or states absolute bottom conditions.
        </div>
      </div>

      {/* Aggregate Scorecards */}
      <RecoveryScoreCard />

      {/* Primary Dashboard Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (8 cols): Filters & Main Audited Cards list */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Filter Bar */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-2.5">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200 font-mono">
                  Parametric Ingestion Filters
                </h3>
              </div>
              {isFiltersActive && (
                <button 
                  onClick={resetFilters} 
                  className="text-[10px] text-indigo-400 hover:text-indigo-300 font-bold font-mono uppercase"
                >
                  Clear Filters
                </button>
              )}
            </div>

            {/* Global Search input */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search recovery records by company ticker, stage, keyword or evidence content..."
                className="w-full bg-zinc-950 border border-zinc-850 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-750"
              />
            </div>

            {/* Select options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {/* Segment filter (All, Portfolio, Watchlist) */}
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Asset Segment</label>
                <div className="flex bg-zinc-950 p-1 rounded-lg border border-zinc-850">
                  {(['ALL', 'PORTFOLIO', 'WATCHLIST'] as const).map((segment) => (
                    <button
                      key={segment}
                      onClick={() => setSelectedSegment(segment)}
                      className={`flex-1 text-[10px] font-bold py-1 px-2.5 rounded transition-colors uppercase ${
                        selectedSegment === segment 
                          ? 'bg-zinc-900 text-zinc-100 border border-zinc-800' 
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {segment}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recovery Stage Select */}
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1 font-sans">Recovery Stage</label>
                <select
                  value={activeStageFilter}
                  onChange={(e) => setActiveStageFilter(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 text-zinc-300 rounded-lg p-2 focus:outline-none focus:border-zinc-700 font-mono"
                >
                  <option value="ALL">All Stages</option>
                  <option value="Strong Downtrend">Strong Downtrend</option>
                  <option value="Weak Downtrend">Weak Downtrend</option>
                  <option value="Possible Bottom Formation">Possible Bottom Formation</option>
                  <option value="Early Recovery">Early Recovery</option>
                  <option value="Confirmed Recovery">Confirmed Recovery</option>
                  <option value="Strong Uptrend">Strong Uptrend</option>
                </select>
              </div>
            </div>
          </div>

          {/* Core audited recovery records list */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 text-emerald-400" />
                Audited Recovery Traces ({filteredRecoveries.length})
              </h3>
              <span className="text-[10px] text-zinc-500 font-mono uppercase">Click card to drill-down evidence ledger</span>
            </div>

            {filteredRecoveries.length === 0 ? (
              <div className="bg-zinc-900 border border-zinc-800 p-12 text-center rounded-2xl text-xs text-zinc-500">
                <AlertTriangle className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
                <p className="font-semibold text-zinc-400">No recovery traces matches your filters.</p>
                <button onClick={resetFilters} className="mt-3 text-indigo-400 hover:text-indigo-300 underline font-bold">
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredRecoveries.map((rec) => (
                  <div
                    key={rec.stockId}
                    onClick={() => setSelectedStockId(rec.stockId)}
                    className="bg-zinc-900 hover:bg-zinc-850/60 border border-zinc-800 hover:border-zinc-700 p-5 rounded-2xl shadow-sm transition-all duration-300 cursor-pointer group relative overflow-hidden"
                  >
                    {/* Visual indicators */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="font-extrabold font-mono text-zinc-100 text-xs bg-zinc-950 px-2.5 py-0.5 rounded border border-zinc-850">
                            {rec.stockId}
                          </span>
                          <span className={`text-[9px] font-bold uppercase font-mono px-2 py-0.2 rounded border tracking-wider ${getStageBadgeColor(rec.recoveryStage)}`}>
                            {rec.recoveryStage}
                          </span>
                          <span className={`text-[9px] font-bold font-mono px-1.5 py-0.2 rounded border ${
                            rec.confidence === 'Very High' ? 'text-emerald-400 border-emerald-950 bg-emerald-950/20' :
                            rec.confidence === 'High' ? 'text-blue-400 border-blue-950 bg-blue-950/20' : 'text-zinc-500 border-zinc-850 bg-zinc-900'
                          }`}>
                            {rec.confidence} Confidence
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest pt-0.5 font-mono">
                          Naira Equity • Adjusted Probability: {rec.recoveryProbability}%
                        </p>
                      </div>

                      {/* Display Score Badge */}
                      <div className="flex items-baseline gap-1">
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Evidence Score</span>
                        <span className="text-xl font-bold font-mono text-emerald-400 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-850">
                          {rec.recoveryScore}
                        </span>
                      </div>
                    </div>

                    {/* Brief citation summary */}
                    <p className="text-xs text-zinc-300 mt-3 font-normal leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-850/40">
                      {rec.evidenceSummary}
                    </p>

                    {/* Bottom signals tags counters */}
                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mt-4 pt-3 border-t border-zinc-850">
                      <div className="flex items-center gap-3">
                        <span className="text-emerald-500 font-bold">✓ {rec.positiveSignalsCount} Positive Signals</span>
                        <span className="text-amber-500 font-bold">⚠ {rec.negativeSignalsCount} Counter Risks</span>
                      </div>

                      <div className="flex items-center gap-1.5 text-indigo-400 group-hover:text-indigo-300 transition-colors font-bold font-mono uppercase text-[9px]">
                        <span>Open Audit Trace</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (4 cols): Sidebars, Top Leads, Emerging Lists, Calibration History summary */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Top Opportunities List Panel */}
          <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200 border-b border-zinc-850 pb-2 flex items-center gap-1.5 font-mono">
              <Star className="w-4 h-4 text-emerald-400 shrink-0" />
              Top Recovery Opportunities
            </h3>

            <div className="space-y-3">
              {highScores.map((rec) => (
                <div 
                  key={rec.stockId}
                  onClick={() => setSelectedStockId(rec.stockId)}
                  className="bg-zinc-950 p-3 rounded-xl border border-zinc-850/60 hover:border-zinc-700 cursor-pointer transition-all text-xs flex justify-between items-center"
                >
                  <div className="space-y-0.5">
                    <span className="font-extrabold text-[9px] font-mono bg-zinc-900 px-2 py-0.5 rounded border border-zinc-850 text-zinc-300">
                      {rec.stockId}
                    </span>
                    <p className="font-bold text-zinc-300 line-clamp-1">{rec.recoveryStage}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-emerald-400 block">{rec.recoveryScore} pts</span>
                    <span className="text-[9px] text-zinc-500 font-mono">Probability: {rec.recoveryProbability}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Emerging & Possible Bottoms list */}
          <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200 border-b border-zinc-850 pb-2 flex items-center gap-1.5 font-mono">
              <RefreshCw className="w-4 h-4 text-indigo-400 shrink-0" />
              Emerging Recoveries
            </h3>

            <div className="space-y-3">
              {emergingGroup.length === 0 ? (
                <p className="text-[11px] text-zinc-500">All monitored assets hold confirmed status bounds.</p>
              ) : (
                emergingGroup.map((rec) => (
                  <div 
                    key={rec.stockId}
                    onClick={() => setSelectedStockId(rec.stockId)}
                    className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850/60 hover:border-zinc-700 cursor-pointer transition-all text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[9px] font-mono text-zinc-400 bg-zinc-900 px-1.5 py-0.2 rounded">
                        {rec.stockId}
                      </span>
                      <span className={`text-[9px] font-mono font-semibold uppercase px-1.5 rounded border ${getStageBadgeColor(rec.recoveryStage)}`}>
                        {rec.recoveryStage}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-normal font-sans line-clamp-2">
                      {rec.evidenceSummary}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Analytical Transparency Info box */}
          <div className="bg-zinc-950 border border-indigo-950/70 p-5 rounded-2xl relative overflow-hidden">
            <div className="flex items-center gap-1.5 text-indigo-400 mb-2">
              <Info className="w-4.5 h-4.5 shrink-0" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Explainable Trace Standard</h4>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
              Amanah AI strictly complies with professional investment audit practices. Standardized inputs ensure every recovery trace remains completely transparent and explainable across corporate actions, margins, and compliance limits.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
