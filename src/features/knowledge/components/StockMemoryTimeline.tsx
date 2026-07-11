/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useKnowledgeStore } from '../store/knowledge.store';
import { memoryService } from '../services/memory.service';
import { historyService } from '../services/history.service';
import { calculateConvictionTrend } from '../utils/knowledge.utils';
import { 
  Activity, ArrowUpRight, ArrowDownRight, Award, Compass, Clock, Edit2, 
  Eye, FileText, Info, HelpCircle, Shield, ShieldAlert, Sparkles, TrendingUp 
} from 'lucide-react';

interface StockMemoryTimelineProps {
  stockId: string;
}

export function StockMemoryTimeline({ stockId }: StockMemoryTimelineProps) {
  const { events, getStockThesisHistory, getStockConvictionHistory, addKnowledgeEvent } = useKnowledgeStore();
  
  const [activeTab, setActiveTab] = useState<'trends' | 'thesis'>('trends');

  // Load history records
  const convictionHistory = getStockConvictionHistory(stockId);
  const thesisHistory = getStockThesisHistory(stockId);
  const decisionLogs = historyService.getDecisionHistory(stockId);

  // Calculate trend metrics
  const trend = memoryService.getStockConvictionTrend(stockId);

  // Form states to update thesis (simulate)
  const [showEditThesis, setShowEditThesis] = useState(false);
  const [newBullPoint, setNewBullPoint] = useState('');
  const [newBearPoint, setNewBearPoint] = useState('');
  const [newNeutralPoint, setNewNeutralPoint] = useState('');
  const [changeReason, setChangeReason] = useState('');

  const currentThesis = thesisHistory[0] || {
    version: 'v1.0.0',
    bullPoints: ['Standard industrial positioning.'],
    bearPoints: ['Potential logistical overheads.'],
    neutralPoints: ['Steady GDP tracks.'],
    timestamp: Date.now()
  };

  const handleUpdateThesis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!changeReason) return;

    // Compile points
    const finalBull = newBullPoint 
      ? [...currentThesis.bullPoints, newBullPoint]
      : currentThesis.bullPoints;

    const finalBear = newBearPoint
      ? [...currentThesis.bearPoints, newBearPoint]
      : currentThesis.bearPoints;

    const finalNeutral = newNeutralPoint
      ? [...currentThesis.neutralPoints, newNeutralPoint]
      : currentThesis.neutralPoints;

    // Dynamic Versioning bump
    const currentVerParts = currentThesis.version.replace('v', '').split('.');
    const nextVer = `v${currentVerParts[0]}.${Number(currentVerParts[1] || 0) + 1}.0`;

    const newVersion = {
      id: `TH-${stockId}-${Date.now()}`,
      stockId,
      timestamp: Date.now(),
      version: nextVer,
      bullPoints: finalBull,
      bearPoints: finalBear,
      neutralPoints: finalNeutral,
      modifiedReason: changeReason
    };

    historyService.archiveThesisVersion(newVersion);

    // Also inject a KnowledgeEvent for audit traceability
    addKnowledgeEvent({
      eventType: 'Thesis Modified',
      entityType: 'Stock',
      entityId: stockId,
      title: `${stockId} Investment Thesis Updated to ${nextVer}`,
      summary: `Research analyst amended the strategic thesis. Reason: ${changeReason}`,
      details: `New additions:\n- Bull: ${newBullPoint || 'None'}\n- Bear: ${newBearPoint || 'None'}\n- Neutral: ${newNeutralPoint || 'None'}`,
      source: 'Analyst Internal Command Panel',
      importance: 'Medium',
      confidence: 'High',
      tags: ['Thesis-Update', stockId, 'Strategic-Traces'],
      createdBy: 'Analyst Terminal'
    });

    // Reset
    setNewBullPoint('');
    setNewBearPoint('');
    setNewNeutralPoint('');
    setChangeReason('');
    setShowEditThesis(false);
  };

  const getDeltaStyles = (val: number) => {
    if (val > 0) return 'text-emerald-400 font-mono text-[10px] flex items-center';
    if (val < 0) return 'text-red-400 font-mono text-[10px] flex items-center';
    return 'text-zinc-500 font-mono text-[10px]';
  };

  return (
    <div className="space-y-6">
      {/* Overview Block */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-zinc-950/40 p-4 border border-zinc-900 rounded-2xl">
        <div className="space-y-1">
          <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Conviction Score</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-extrabold font-mono text-zinc-100">{trend.currentConviction}%</span>
            {trend.convictionDelta !== 0 && (
              <span className={getDeltaStyles(trend.convictionDelta)}>
                {trend.convictionDelta > 0 ? '+' : ''}{trend.convictionDelta}%
              </span>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Platform Confidence</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-extrabold font-mono text-zinc-100">{trend.currentConfidence}%</span>
            {trend.confidenceDelta !== 0 && (
              <span className={getDeltaStyles(trend.confidenceDelta)}>
                {trend.confidenceDelta > 0 ? '+' : ''}{trend.confidenceDelta}%
              </span>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Capital Recovery</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-extrabold font-mono text-zinc-100">{trend.currentRecovery}%</span>
            {trend.recoveryDelta !== 0 && (
              <span className={getDeltaStyles(trend.recoveryDelta)}>
                {trend.recoveryDelta > 0 ? '+' : ''}{trend.recoveryDelta}%
              </span>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Decision Velocity</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-extrabold font-mono text-zinc-100">{trend.currentDecision}%</span>
            {trend.decisionDelta !== 0 && (
              <span className={getDeltaStyles(trend.decisionDelta)}>
                {trend.decisionDelta > 0 ? '+' : ''}{trend.decisionDelta}%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Sub tabs switcher */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('trends')}
            className={`text-xs font-bold font-mono uppercase pb-2 transition-all ${
              activeTab === 'trends'
                ? 'text-emerald-400 border-b-2 border-emerald-400'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Conviction Traces
          </button>
          <button
            onClick={() => setActiveTab('thesis')}
            className={`text-xs font-bold font-mono uppercase pb-2 transition-all ${
              activeTab === 'thesis'
                ? 'text-emerald-400 border-b-2 border-emerald-400'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Thesis Evolution History ({thesisHistory.length})
          </button>
        </div>

        {activeTab === 'thesis' && (
          <button
            onClick={() => setShowEditThesis(true)}
            className="text-[10px] bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 font-bold font-mono uppercase px-2.5 py-1 rounded transition-colors flex items-center gap-1"
          >
            <Edit2 className="w-3 h-3" />
            <span>Update Thesis</span>
          </button>
        )}
      </div>

      {/* Tab: Conviction Traces */}
      {activeTab === 'trends' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Charts panel - custom canvas-less visual block */}
          <div className="lg:col-span-2 bg-zinc-950/20 border border-zinc-900 rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-zinc-200 font-mono uppercase flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-400" />
                Multi-Vector Conviction Trends
              </h3>
              <span className="text-[10px] font-mono text-zinc-500">{trend.velocityText}</span>
            </div>

            {/* Custom chart visualization */}
            <div className="h-44 flex items-end justify-between gap-2 bg-zinc-950/80 p-4 border border-zinc-900 rounded-xl relative overflow-hidden">
              {/* Grid Lines */}
              <div className="absolute inset-x-0 top-1/4 h-[1px] bg-zinc-900/40"></div>
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-zinc-900/40"></div>
              <div className="absolute inset-x-0 top-3/4 h-[1px] bg-zinc-900/40"></div>

              {convictionHistory.map((point, idx) => {
                const date = new Date(point.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center group relative z-10">
                    {/* Tooltip bar */}
                    <div className="absolute bottom-full mb-2 bg-zinc-900 border border-zinc-800 text-[9px] font-mono text-zinc-200 p-2 rounded shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none w-32 space-y-1">
                      <div className="font-bold text-zinc-400 text-[8px] pb-1 border-b border-zinc-800">{date}</div>
                      <div className="flex justify-between"><span>Conviction:</span> <span className="font-bold text-zinc-100">{point.convictionScore}%</span></div>
                      <div className="flex justify-between"><span>Confidence:</span> <span className="font-bold text-zinc-100">{point.confidenceScore}%</span></div>
                      <div className="flex justify-between"><span>Recovery:</span> <span className="font-bold text-zinc-100">{point.recoveryScore}%</span></div>
                    </div>

                    {/* Columns representing scores */}
                    <div className="w-full flex justify-center gap-0.5 items-end h-28 max-w-[40px]">
                      {/* Conviction */}
                      <div 
                        className="w-1.5 bg-emerald-500 rounded-t" 
                        style={{ height: `${point.convictionScore}%` }}
                      ></div>
                      {/* Confidence */}
                      <div 
                        className="w-1.5 bg-blue-500 rounded-t" 
                        style={{ height: `${point.confidenceScore}%` }}
                      ></div>
                      {/* Recovery */}
                      <div 
                        className="w-1.5 bg-indigo-500 rounded-t" 
                        style={{ height: `${point.recoveryScore}%` }}
                      ></div>
                    </div>

                    <span className="text-[8px] font-mono text-zinc-500 font-bold mt-2 truncate max-w-full">
                      {date}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Legend indicators */}
            <div className="flex items-center justify-center gap-6 text-[10px] font-mono">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-sm"></div>
                <span className="text-zinc-400">Conviction Core</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 bg-blue-500 rounded-sm"></div>
                <span className="text-zinc-400">Platform Confidence</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm"></div>
                <span className="text-zinc-400">Active Recovery</span>
              </div>
            </div>
          </div>

          {/* Side: Decision Shifts */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">Fiduciary Decision Logs</h4>
            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
              {decisionLogs.length === 0 ? (
                <div className="text-[11px] text-zinc-500 font-mono italic">No rating shifts logged.</div>
              ) : (
                decisionLogs.map(log => (
                  <div key={log.id} className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold font-mono text-zinc-100 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                        {log.previousRecommendation} → {log.currentRecommendation}
                      </span>
                      <span className="text-[9px] font-mono text-zinc-500">
                        {new Date(log.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-300 leading-relaxed">
                      {log.reasonForChange}
                    </p>
                    {log.evidence && log.evidence.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-wider font-mono block">Documented Evidences:</span>
                        <ul className="list-disc pl-3 text-[9px] text-zinc-400 space-y-0.5 leading-snug">
                          {log.evidence.map((ev, idx) => <li key={idx}>{ev}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Thesis Evolution History */}
      {activeTab === 'thesis' && (
        <div className="space-y-6">
          {thesisHistory.map((version, index) => (
            <div 
              key={version.id} 
              className={`bg-zinc-950/20 border border-zinc-900 rounded-2xl p-4 space-y-4 ${
                index === 0 ? 'ring-1 ring-emerald-500/20 border-emerald-950/40' : 'opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold font-mono text-zinc-100 bg-zinc-900 px-2.5 py-1 rounded border border-zinc-800">
                    {version.version}
                  </span>
                  {index === 0 && (
                    <span className="text-[9px] font-bold text-emerald-400 uppercase font-mono bg-emerald-950/40 border border-emerald-900/40 px-2 py-0.5 rounded">
                      Active Screen
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-mono text-zinc-500">
                  Logged on {new Date(version.timestamp).toLocaleDateString()} at {new Date(version.timestamp).toLocaleTimeString()}
                </span>
              </div>

              {/* Modify reason statement */}
              <div className="flex items-start gap-1.5 bg-zinc-950/80 p-2 border border-zinc-900/60 rounded-lg text-[11px]">
                <Info className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-zinc-400 uppercase tracking-wider font-mono text-[9px] block">Audit Release Vector:</span>
                  <p className="text-zinc-300 italic">{version.modifiedReason}</p>
                </div>
              </div>

              {/* Triple Thesis Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Bull */}
                <div className="bg-emerald-950/5 border border-emerald-900/10 p-3 rounded-xl space-y-2">
                  <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider font-mono flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    BULL THESIS (Capital Safety Option)
                  </span>
                  <ul className="list-disc pl-4 text-[10px] text-zinc-300 space-y-1.5 leading-snug">
                    {version.bullPoints.map((pt, idx) => <li key={idx}>{pt}</li>)}
                  </ul>
                </div>

                {/* Bear */}
                <div className="bg-red-950/5 border border-red-900/10 p-3 rounded-xl space-y-2">
                  <span className="text-[9px] font-bold text-rose-400 uppercase tracking-wider font-mono flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    BEAR THESIS (Capital Risk Stress)
                  </span>
                  <ul className="list-disc pl-4 text-[10px] text-zinc-300 space-y-1.5 leading-snug">
                    {version.bearPoints.map((pt, idx) => <li key={idx}>{pt}</li>)}
                  </ul>
                </div>

                {/* Neutral */}
                <div className="bg-zinc-900/10 border border-zinc-800/50 p-3 rounded-xl space-y-2">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider font-mono flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5" />
                    NEUTRAL THESIS (Conservative Base)
                  </span>
                  <ul className="list-disc pl-4 text-[10px] text-zinc-300 space-y-1.5 leading-snug">
                    {version.neutralPoints.map((pt, idx) => <li key={idx}>{pt}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Update Thesis Modal Form */}
      {showEditThesis && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
              <h3 className="text-sm font-extrabold font-mono text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Update Investment Thesis — {stockId}
              </h3>
              <button 
                onClick={() => setShowEditThesis(false)}
                className="text-xs text-zinc-500 hover:text-zinc-300 font-bold font-mono"
              >
                CANCEL
              </button>
            </div>

            <form onSubmit={handleUpdateThesis} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-emerald-400 uppercase font-mono">Add New Bull Point (Optional)</label>
                <input
                  type="text"
                  value={newBullPoint}
                  onChange={e => setNewBullPoint(e.target.value)}
                  placeholder="e.g. Local distribution network expansion finalized..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-rose-400 uppercase font-mono">Add New Bear Point (Optional)</label>
                <input
                  type="text"
                  value={newBearPoint}
                  onChange={e => setNewBearPoint(e.target.value)}
                  placeholder="e.g. Higher pricing pressures on spare parts..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Add New Neutral Point (Optional)</label>
                <input
                  type="text"
                  value={newNeutralPoint}
                  onChange={e => setNewNeutralPoint(e.target.value)}
                  placeholder="e.g. Steady maintenance operations scheduled..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Modification Reason (Required for Audit Trace)</label>
                <textarea
                  required
                  rows={2}
                  value={changeReason}
                  onChange={e => setChangeReason(e.target.value)}
                  placeholder="Clearly explain the macroeconomic or balance sheet event that triggered this thesis upgrade..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-900 hover:bg-emerald-850 text-emerald-100 font-bold font-mono text-xs uppercase py-2.5 rounded-lg transition-colors border border-emerald-800"
              >
                Deploy Modified Thesis Version
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
