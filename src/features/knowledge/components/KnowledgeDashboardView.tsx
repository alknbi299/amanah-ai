/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useKnowledgeStore } from '../store/knowledge.store';
import { TimelineViewer } from './TimelineViewer';
import { StockMemoryTimeline } from './StockMemoryTimeline';
import { LessonsConsole } from './LessonsConsole';
import { KnowledgeGraphViewer } from './KnowledgeGraphViewer';
import { KnowledgeEventType, EventImportance } from '../types/knowledge.types';
import { 
  Activity, AlertCircle, BookOpen, Brain, Calendar, ChevronRight, Cpu, 
  Database, Eye, Filter, Info, Network, Plus, Search, Sparkles, Tag, TrendingUp, Radio 
} from 'lucide-react';

export function KnowledgeDashboardView() {
  const {
    events,
    relationships,
    lessons,
    selectedStockId,
    setSelectedStockId,
    filterEventType,
    setFilterEventType,
    filterImportance,
    setFilterImportance,
    searchQuery,
    setSearchQuery,
    resetFilters,
    addKnowledgeEvent
  } = useKnowledgeStore();

  const [activeTab, setActiveTab] = useState<'timeline' | 'stock' | 'lessons' | 'graph'>('timeline');
  const [showEventModal, setShowEventModal] = useState(false);

  // New Event Form State
  const [newTitle, setNewTitle] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newDetails, setNewDetails] = useState('');
  const [newType, setNewType] = useState<KnowledgeEventType>('Signal Triggered');
  const [newEntityId, setNewEntityId] = useState('DANGCEM');
  const [newImportance, setNewImportance] = useState<EventImportance>('Medium');
  const [newSource, setNewSource] = useState('');
  const [newTags, setNewTags] = useState('');

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newSummary) return;

    addKnowledgeEvent({
      eventType: newType,
      entityType: newEntityId === 'PORTFOLIO' ? 'Portfolio' : 'Stock',
      entityId: newEntityId.toUpperCase(),
      title: newTitle,
      summary: newSummary,
      details: newDetails || undefined,
      source: newSource || 'Manual Operator Terminal',
      importance: newImportance,
      confidence: 'High',
      tags: newTags.split(',').map(t => t.trim().toLowerCase()).filter(t => t !== ''),
      createdBy: 'Manual Analyst Interface'
    });

    // Reset
    setNewTitle('');
    setNewSummary('');
    setNewDetails('');
    setNewType('Signal Triggered');
    setNewEntityId('DANGCEM');
    setNewImportance('Medium');
    setNewSource('');
    setNewTags('');
    setShowEventModal(false);

    // Switch to timeline tab to show the new event
    setActiveTab('timeline');
  };

  const getTrackedStocks = () => {
    const stocks = new Set<string>();
    events.forEach(e => {
      if (e.entityId && e.entityId !== 'PORTFOLIO') {
        stocks.add(e.entityId.toUpperCase());
      }
    });
    return Array.from(stocks);
  };

  const uniqueTagsSet = new Set<string>();
  events.forEach(e => e.tags.forEach(t => uniqueTagsSet.add(t)));
  const topTags = Array.from(uniqueTagsSet).slice(0, 5);

  return (
    <div className="space-y-6">
      
      {/* Premium Title Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-900 pb-5">
        <div>
          <span className="text-[10px] bg-emerald-950/40 text-emerald-400 font-bold border border-emerald-900/40 px-3 py-1 rounded-full uppercase tracking-widest font-mono">
            Amanah Platform Tier-0
          </span>
          <h1 className="text-xl font-extrabold font-sans text-zinc-100 tracking-tight mt-2 flex items-center gap-2">
            <Brain className="w-6 h-6 text-emerald-400 shrink-0" />
            Investment Knowledge & Memory Engine™
          </h1>
          <p className="text-xs text-zinc-400 mt-1 max-w-2xl leading-relaxed">
            The immutable transparency ledger of Amanah AI. Connects technical signals, recovery audits, Shariah-compliance debt shifts, and strategic lessons into a unified Knowledge Graph for future AI Agent committee systems.
          </p>
        </div>

        <button
          onClick={() => setShowEventModal(true)}
          className="text-xs bg-emerald-950/20 hover:bg-emerald-950/40 border border-emerald-900/40 text-emerald-400 hover:text-emerald-300 font-bold font-mono uppercase px-4 py-2 rounded-xl transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Inject Custom Memory Event</span>
        </button>
      </div>

      {/* Global Ingestion Analytics bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
          <Database className="w-5 h-5 text-blue-400 shrink-0" />
          <div>
            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono block">Ingested Events</span>
            <span className="text-lg font-bold font-mono text-zinc-200">{events.length} logs</span>
          </div>
        </div>

        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
          <Network className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono block">Causal Edges</span>
            <span className="text-lg font-bold font-mono text-zinc-200">{relationships.length} links</span>
          </div>
        </div>

        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
          <BookOpen className="w-5 h-5 text-rose-400 shrink-0" />
          <div>
            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono block">Fiduciary Lessons</span>
            <span className="text-lg font-bold font-mono text-zinc-200">{lessons.length} nodes</span>
          </div>
        </div>

        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex items-center gap-3">
          <Cpu className="w-5 h-5 text-purple-400 shrink-0" />
          <div>
            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono block">Active Shariah Board</span>
            <span className="text-sm font-bold font-mono text-emerald-400 uppercase">Audit Verified</span>
          </div>
        </div>
      </div>

      {/* Main Viewport grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Side: Controls & Core Tab Switcher (8 cols) */}
        <div className="xl:col-span-8 space-y-4">
          
          {/* Tabs bar */}
          <div className="flex items-center justify-between bg-zinc-950/60 p-1 border border-zinc-900 rounded-xl">
            <div className="flex gap-1.5 flex-wrap">
              <button
                onClick={() => { setActiveTab('timeline'); resetFilters(); }}
                className={`text-[10px] font-bold font-mono uppercase px-3 py-2 rounded-lg transition-all ${
                  activeTab === 'timeline'
                    ? 'bg-zinc-900 text-zinc-100 border border-zinc-800'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Global Timeline Ledger
              </button>
              <button
                onClick={() => { 
                  setActiveTab('stock'); 
                  if (selectedStockId === 'ALL') setSelectedStockId('DANGCEM'); 
                }}
                className={`text-[10px] font-bold font-mono uppercase px-3 py-2 rounded-lg transition-all ${
                  activeTab === 'stock'
                    ? 'bg-zinc-900 text-zinc-100 border border-zinc-800'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Entity Memory Files
              </button>
              <button
                onClick={() => setActiveTab('lessons')}
                className={`text-[10px] font-bold font-mono uppercase px-3 py-2 rounded-lg transition-all ${
                  activeTab === 'lessons'
                    ? 'bg-zinc-900 text-zinc-100 border border-zinc-800'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Lessons Engine
              </button>
              <button
                onClick={() => setActiveTab('graph')}
                className={`text-[10px] font-bold font-mono uppercase px-3 py-2 rounded-lg transition-all ${
                  activeTab === 'graph'
                    ? 'bg-zinc-900 text-zinc-100 border border-zinc-800'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Relational Graph Map
              </button>
            </div>
            
            <button
              onClick={resetFilters}
              className="text-[9px] font-bold font-mono text-zinc-500 hover:text-zinc-300 uppercase px-2.5 py-1.5"
            >
              Reset Filters
            </button>
          </div>

          {/* Unified Filter Console */}
          <div className="bg-zinc-950/30 border border-zinc-900 p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
            
            <div className="space-y-1">
              <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase flex items-center gap-1">
                <Search className="w-3 h-3 text-zinc-600" /> Query Index
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search events, tags..."
                className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-1.5 rounded-lg focus:outline-none focus:border-zinc-700"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase flex items-center gap-1">
                <Filter className="w-3 h-3 text-zinc-600" /> Entity Focus
              </label>
              <select
                value={selectedStockId}
                onChange={e => {
                  setSelectedStockId(e.target.value);
                  if (activeTab === 'timeline') setActiveTab('timeline');
                }}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-1.5 rounded-lg focus:outline-none focus:border-zinc-700"
              >
                <option value="ALL">ALL Asset Memories</option>
                <option value="PORTFOLIO">PORTFOLIO Events</option>
                {getTrackedStocks().map(ticker => (
                  <option key={ticker} value={ticker}>{ticker} Memory</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase flex items-center gap-1">
                <Activity className="w-3 h-3 text-zinc-600" /> Event Domain
              </label>
              <select
                value={filterEventType}
                onChange={e => setFilterEventType(e.target.value as any)}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-1.5 rounded-lg focus:outline-none focus:border-zinc-700"
              >
                <option value="ALL">ALL Domain Types</option>
                <option value="Signal Triggered">Signal Triggered</option>
                <option value="Recovery Updated">Recovery Updated</option>
                <option value="Decision Vector Shifted">Decision Vector Shifted</option>
                <option value="Portfolio Allocation Adjusted">Allocation Adjusted</option>
                <option value="Corporate Action Logged">Corporate Action</option>
                <option value="Watchlist Event">Watchlist Event</option>
                <option value="Thesis Modified">Thesis Modified</option>
                <option value="Lessons Identified">Lessons Identified</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase flex items-center gap-1">
                <Info className="w-3 h-3 text-zinc-600" /> Priority Safety
              </label>
              <select
                value={filterImportance}
                onChange={e => setFilterImportance(e.target.value as any)}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-1.5 rounded-lg focus:outline-none focus:border-zinc-700"
              >
                <option value="ALL">ALL Priorities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

          </div>

          {/* Render Tab Contents */}
          <div className="bg-zinc-950/20 border border-zinc-900 p-5 rounded-2xl min-h-[380px]">
            {activeTab === 'timeline' && <TimelineViewer />}
            
            {activeTab === 'stock' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                  <div>
                    <h2 className="text-xs font-bold text-zinc-100 uppercase font-mono tracking-wider flex items-center gap-1">
                      <Cpu className="w-4 h-4 text-emerald-400" />
                      Analyzing Memory File: {selectedStockId === 'ALL' ? 'DANGCEM' : selectedStockId}
                    </h2>
                    <p className="text-[11px] text-zinc-500">
                      Historical risk scores, financial ratios and qualitative conviction history logs.
                    </p>
                  </div>
                  <select
                    value={selectedStockId === 'ALL' ? 'DANGCEM' : selectedStockId}
                    onChange={e => setSelectedStockId(e.target.value)}
                    className="bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2.5 py-1 rounded-lg focus:outline-none"
                  >
                    {getTrackedStocks().map(ticker => (
                      <option key={ticker} value={ticker}>{ticker} Memory</option>
                    ))}
                  </select>
                </div>

                <StockMemoryTimeline stockId={selectedStockId === 'ALL' ? 'DANGCEM' : selectedStockId} />
              </div>
            )}

            {activeTab === 'lessons' && <LessonsConsole />}

            {activeTab === 'graph' && <KnowledgeGraphViewer />}
          </div>

        </div>

        {/* Right Side: Sidebar Modules (4 cols) */}
        <div className="xl:col-span-4 space-y-6">
          
          {/* 1. Biggest Portfolio Changes */}
          <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 space-y-4">
            <h3 className="text-xs font-bold text-zinc-200 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              Strategic Memory Milestones
            </h3>
            
            <div className="space-y-3">
              <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded">
                    Re-balancing Action
                  </span>
                  <span className="text-[9px] font-mono text-zinc-500">11 days ago</span>
                </div>
                <h4 className="text-[11px] font-bold text-zinc-200">Dangote Cement allocation doubled to 8.0%</h4>
                <p className="text-[10px] text-zinc-400">Capital redeployed from cash reserves following N42B debt write-down validation.</p>
              </div>

              <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-amber-400 bg-amber-950/40 px-1.5 py-0.5 rounded">
                    Risk Pruning
                  </span>
                  <span className="text-[9px] font-mono text-zinc-500">17 days ago</span>
                </div>
                <h4 className="text-[11px] font-bold text-zinc-200">Nestle Nigeria holdings reduced size</h4>
                <p className="text-[10px] text-zinc-400">Tactical exit triggered as raw ingredient price rises violated margin rules.</p>
              </div>
            </div>
          </div>

          {/* 2. Top Tags Cloud */}
          <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 space-y-3">
            <h3 className="text-xs font-bold text-zinc-200 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-emerald-400" />
              High Density Index Tags
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {topTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => { setSearchQuery(tag); setActiveTab('timeline'); }}
                  className="text-[10px] font-mono bg-zinc-900 border border-zinc-850 text-zinc-300 px-2 py-1 rounded-md hover:text-zinc-100 transition-colors"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Sprint 10 AI Readiness Board */}
          <div className="bg-emerald-950/10 border border-emerald-900/30 rounded-2xl p-4 space-y-4">
            <div className="flex items-start gap-2.5">
              <Brain className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold text-emerald-400 font-mono uppercase">
                  Sprint 10: Ingestion Readiness
                </h3>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  The Investment Knowledge & Memory Engine holds 100% of the structured relationship vectors requested for multi-persona execution.
                </p>
              </div>
            </div>

            {/* Structured checklists */}
            <div className="space-y-2 border-t border-emerald-900/25 pt-3 text-[10px] text-zinc-300">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-md bg-emerald-900/40 border border-emerald-700/50 flex items-center justify-center">
                  <span className="text-[8px] text-emerald-300">✓</span>
                </div>
                <span>Shariah Scholar (Memory & audit reference hooks)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-md bg-emerald-900/40 border border-emerald-700/50 flex items-center justify-center">
                  <span className="text-[8px] text-emerald-300">✓</span>
                </div>
                <span>Quantitative Analyst (Historical conviction score matrices)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-md bg-emerald-900/40 border border-emerald-700/50 flex items-center justify-center">
                  <span className="text-[8px] text-emerald-300">✓</span>
                </div>
                <span>Macro Risk Expert (Commodity inputs warning logs)</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Inject Custom Memory Event Modal */}
      {showEventModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
              <h3 className="text-sm font-extrabold font-mono text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                <Brain className="w-4 h-4 text-emerald-400" />
                Inject Custom Memory Event
              </h3>
              <button 
                onClick={() => setShowEventModal(false)}
                className="text-xs text-zinc-500 hover:text-zinc-300 font-bold font-mono"
              >
                CANCEL
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Event Type / Domain</label>
                  <select
                    value={newType}
                    onChange={e => setNewType(e.target.value as KnowledgeEventType)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                  >
                    <option value="Signal Triggered">Signal Triggered</option>
                    <option value="Recovery Updated">Recovery Updated</option>
                    <option value="Decision Vector Shifted">Decision Vector Shifted</option>
                    <option value="Portfolio Allocation Adjusted">Allocation Adjusted</option>
                    <option value="Corporate Action Logged">Corporate Action Logged</option>
                    <option value="Watchlist Event">Watchlist Event</option>
                    <option value="Thesis Modified">Thesis Modified</option>
                    <option value="Lessons Identified">Lessons Identified</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Entity / Ticker Target</label>
                  <select
                    value={newEntityId}
                    onChange={e => setNewEntityId(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-2 rounded-lg focus:outline-none"
                  >
                    <option value="DANGCEM">DANGCEM (Dangote Cement)</option>
                    <option value="MTNN">MTNN (MTN Nigeria)</option>
                    <option value="NESTLE">NESTLE (Nestle Nigeria)</option>
                    <option value="GTCO">GTCO (Guaranty Trust Bank)</option>
                    <option value="PORTFOLIO">PORTFOLIO (Strategic General)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Event Heading Statement</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Dangote Cement finalized biofuel expansion phase..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Ingestion Inflow Summary</label>
                <input
                  type="text"
                  required
                  value={newSummary}
                  onChange={e => setNewSummary(e.target.value)}
                  placeholder="Summarize the core analytical event..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Importance Tier</label>
                  <select
                    value={newImportance}
                    onChange={e => setNewImportance(e.target.value as EventImportance)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-2 rounded-lg focus:outline-none"
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Citation / Reference Source</label>
                  <input
                    type="text"
                    value={newSource}
                    onChange={e => setNewSource(e.target.value)}
                    placeholder="e.g. NGX filings, Shariah Board Audit..."
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Index Tags (comma separated)</label>
                <input
                  type="text"
                  value={newTags}
                  onChange={e => setNewTags(e.target.value)}
                  placeholder="e.g. biofuel, carbon-neutral, balance-sheet"
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Detailed Telemetry Log (Optional)</label>
                <textarea
                  rows={2}
                  value={newDetails}
                  onChange={e => setNewDetails(e.target.value)}
                  placeholder="Paste raw telemetry snapshots, debt ratios, or audit details here..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-900 hover:bg-emerald-850 text-emerald-100 font-bold font-mono text-xs uppercase py-2.5 rounded-lg transition-colors border border-emerald-800"
              >
                Inject Log and trigger Graph updates
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
