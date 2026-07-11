/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useKnowledgeStore } from '../store/knowledge.store';
import { relationshipService } from '../services/relationship.service';
import { RelationshipType } from '../types/knowledge.types';
import { 
  Activity, ArrowRight, CheckCircle2, ChevronRight, HelpCircle, Info, Link, 
  Map, Network, Plus, Share2, Shield, Sparkles, AlertCircle 
} from 'lucide-react';

export function KnowledgeGraphViewer() {
  const { 
    events, 
    relationships, 
    selectedEventId, 
    setSelectedEventId, 
    addRelationship 
  } = useKnowledgeStore();

  const [centerId, setCenterId] = useState<string>('KE-001');
  const [showLinkLabel, setShowLinkLabel] = useState(false);

  // Link Form State
  const [sourceId, setSourceId] = useState('KE-001');
  const [targetId, setTargetId] = useState('KE-002');
  const [relationType, setRelationType] = useState<RelationshipType>('improves');
  const [description, setDescription] = useState('');

  // Compile detailed peer connections for current center event
  const detailedConnections = relationshipService.getDetailedConnections(centerId);
  const currentCenterEvent = events.find(e => e.id === centerId);

  const handleLinkEvents = (e: React.FormEvent) => {
    e.preventDefault();
    if (sourceId === targetId) return;

    addRelationship(sourceId, targetId, relationType, description || `Relation established: ${relationType}`);
    
    // Reset
    setDescription('');
    setShowLinkLabel(false);
  };

  const getRelationshipStyles = (rel: RelationshipType) => {
    switch (rel) {
      case 'supports':
      case 'improves':
        return 'bg-emerald-950/40 text-emerald-400 border-emerald-900/50';
      case 'contradicts':
      case 'reduces':
        return 'bg-red-950/40 text-rose-400 border-red-900/50';
      case 'causedBy':
      case 'triggeredBy':
        return 'bg-blue-950/40 text-blue-400 border-blue-900/50';
      case 'dependsOn':
        return 'bg-amber-950/40 text-amber-400 border-amber-900/50';
      default:
        return 'bg-zinc-900 text-zinc-300 border-zinc-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-extrabold font-mono text-zinc-100 uppercase tracking-wider flex items-center gap-1.5">
            <Network className="w-4 h-4 text-emerald-400" />
            Knowledge Graph & Relationship Registry
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Visual traces mapping causal sequences, contradictions, and physical dependencies across all platform layers.
          </p>
        </div>
        <button
          onClick={() => setShowLinkLabel(true)}
          className="text-xs bg-emerald-900 hover:bg-emerald-850 border border-emerald-800 text-emerald-300 font-bold font-mono uppercase px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Connect Entities</span>
        </button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: Center Entity Selector & Meta */}
        <div className="space-y-4">
          <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 space-y-3">
            <h3 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">
              Audit Target Selector
            </h3>
            
            <div className="space-y-1">
              <label className="text-[9px] font-mono text-zinc-500 font-bold">FOCUS CENTER EVENT</label>
              <select
                value={centerId}
                onChange={(e) => setCenterId(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
              >
                {events.map(ev => (
                  <option key={ev.id} value={ev.id}>
                    [{ev.id}] {ev.title.slice(0, 42)}...
                  </option>
                ))}
              </select>
            </div>

            {/* Current center detailed card */}
            {currentCenterEvent && (
              <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-3 space-y-2 mt-4">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/30 border border-emerald-900/50 px-1.5 py-0.5 rounded">
                    {currentCenterEvent.eventType}
                  </span>
                  <span className="text-[9px] font-mono text-zinc-500 font-bold">{currentCenterEvent.id}</span>
                </div>
                <h4 className="text-xs font-bold text-zinc-100">{currentCenterEvent.title}</h4>
                <p className="text-[10px] text-zinc-400 leading-relaxed">{currentCenterEvent.summary}</p>
                <div className="text-[9px] font-mono text-zinc-500">
                  Source: <span className="text-zinc-300">{currentCenterEvent.source}</span>
                </div>
              </div>
            )}
          </div>

          {/* Trace explanation block */}
          <div className="bg-zinc-950/20 border border-zinc-900 rounded-2xl p-4 space-y-2.5">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono flex items-center gap-1">
              <Share2 className="w-3.5 h-3.5" />
              Trace-Vetting Mechanism
            </span>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Clicking elements on the right centers the audit focal point. Future AI agents will perform deep search crawls across this causal grid to audit re-balancing proposals.
            </p>
          </div>
        </div>

        {/* Right Columns: Active Node connections mapping */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-zinc-950/20 border border-zinc-900 rounded-2xl p-4 space-y-4">
            <h3 className="text-xs font-bold text-zinc-200 font-mono uppercase flex items-center gap-1.5">
              <Map className="w-4 h-4 text-emerald-400" />
              Direct Node Dependencies Map
            </h3>

            {/* Inbound Causes Lane vs Outbound Consequences Lane */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Inbound Lane (Causes) */}
              <div className="space-y-3">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider font-mono flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  Inbound Causal Triggers (Inward)
                </span>

                <div className="space-y-3">
                  {detailedConnections.filter(c => c.direction === 'inbound').length === 0 ? (
                    <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl text-center text-[10px] text-zinc-500 font-mono italic">
                      No inbound dependencies logged
                    </div>
                  ) : (
                    detailedConnections.filter(c => c.direction === 'inbound').map((conn, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setCenterId(conn.event.id)}
                        className="bg-zinc-950/60 hover:bg-zinc-950/90 border border-zinc-900 hover:border-zinc-800 p-3 rounded-xl space-y-2 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[8px] font-mono text-zinc-500">{conn.event.id}</span>
                          <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${getRelationshipStyles(conn.relationship)}`}>
                            {conn.relationship}
                          </span>
                        </div>
                        <h4 className="text-[11px] font-bold text-zinc-300 group-hover:text-zinc-100 transition-colors leading-snug">
                          {conn.event.title}
                        </h4>
                        <div className="text-[9px] text-zinc-500 italic font-mono leading-relaxed border-t border-zinc-900/50 pt-1.5 mt-1.5">
                          Description: {conn.description}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Outbound Lane (Consequences) */}
              <div className="space-y-3">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider font-mono flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Outbound Actions & Effects (Outward)
                </span>

                <div className="space-y-3">
                  {detailedConnections.filter(c => c.direction === 'outbound').length === 0 ? (
                    <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl text-center text-[10px] text-zinc-500 font-mono italic">
                      No outbound consequences logged
                    </div>
                  ) : (
                    detailedConnections.filter(c => c.direction === 'outbound').map((conn, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setCenterId(conn.event.id)}
                        className="bg-zinc-950/60 hover:bg-zinc-950/90 border border-zinc-900 hover:border-zinc-800 p-3 rounded-xl space-y-2 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[8px] font-mono text-zinc-500">{conn.event.id}</span>
                          <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${getRelationshipStyles(conn.relationship)}`}>
                            {conn.relationship}
                          </span>
                        </div>
                        <h4 className="text-[11px] font-bold text-zinc-300 group-hover:text-zinc-100 transition-colors leading-snug">
                          {conn.event.title}
                        </h4>
                        <div className="text-[9px] text-zinc-500 italic font-mono leading-relaxed border-t border-zinc-900/50 pt-1.5 mt-1.5">
                          Description: {conn.description}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Connection Linker Modal */}
      {showLinkLabel && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
              <h3 className="text-sm font-extrabold font-mono text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                <Link className="w-4 h-4 text-emerald-400" />
                Connect Memory Entities & Events
              </h3>
              <button 
                onClick={() => setShowLinkLabel(false)}
                className="text-xs text-zinc-500 hover:text-zinc-300 font-bold font-mono"
              >
                CANCEL
              </button>
            </div>

            <form onSubmit={handleLinkEvents} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Source Node (Cause / Trigger)</label>
                  <select
                    value={sourceId}
                    onChange={(e) => setSourceId(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                  >
                    {events.map(ev => (
                      <option key={ev.id} value={ev.id}>
                        [{ev.id}] {ev.title.slice(0, 32)}...
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Target Node (Effect / Consequence)</label>
                  <select
                    value={targetId}
                    onChange={(e) => setTargetId(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                  >
                    {events.map(ev => (
                      <option key={ev.id} value={ev.id}>
                        [{ev.id}] {ev.title.slice(0, 32)}...
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Relationship Verb</label>
                <select
                  value={relationType}
                  onChange={(e) => setRelationType(e.target.value as RelationshipType)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                >
                  <option value="supports">supports (Positive backup)</option>
                  <option value="contradicts">contradicts (Conflicting friction)</option>
                  <option value="causedBy">causedBy (Historical source)</option>
                  <option value="improves">improves (Boosts strength)</option>
                  <option value="reduces">reduces (Lowers score)</option>
                  <option value="dependsOn">dependsOn (Hard prerequisite)</option>
                  <option value="triggeredBy">triggeredBy (Event trigger)</option>
                  <option value="relatedTo">relatedTo (Linked index)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Connection Explanation</label>
                <textarea
                  required
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain exactly how these two strategic events connect or how the cause drives the effect..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                />
              </div>

              <button
                type="submit"
                disabled={sourceId === targetId}
                className="w-full bg-emerald-900 hover:bg-emerald-850 disabled:bg-zinc-900 disabled:text-zinc-600 disabled:border-zinc-850 text-emerald-100 font-bold font-mono text-xs uppercase py-2.5 rounded-lg transition-colors border border-emerald-800"
              >
                Inject Connection Edge into Graph
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
