/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useKnowledgeStore } from '../store/knowledge.store';
import { KnowledgeEvent, KnowledgeEventType } from '../types/knowledge.types';
import { timelineService } from '../services/timeline.service';
import { 
  Activity, ArrowDown, ArrowUp, AlertTriangle, Calendar, ChevronDown, ChevronUp, 
  Clock, Cpu, Database, Eye, FileText, Info, Link, Shield, Sparkles, Tag, TrendingUp, Radio
} from 'lucide-react';

interface TimelineViewerProps {
  compact?: boolean;
}

export function TimelineViewer({ compact = false }: TimelineViewerProps) {
  const { 
    selectedStockId, 
    filterEventType, 
    filterImportance, 
    searchQuery,
    setSelectedEventId,
    getFilteredTimeline
  } = useKnowledgeStore();

  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);

  const filteredEvents = getFilteredTimeline();

  // Group events by day label
  const groupedEvents: Array<{ dateLabel: string; events: KnowledgeEvent[] }> = [];
  const groupsMap = new Map<string, KnowledgeEvent[]>();

  filteredEvents.forEach(event => {
    const date = new Date(event.timestamp);
    const dateLabel = date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    if (!groupsMap.has(dateLabel)) {
      groupsMap.set(dateLabel, []);
    }
    groupsMap.get(dateLabel)!.push(event);
  });

  groupsMap.forEach((events, dateLabel) => {
    groupedEvents.push({ dateLabel, events });
  });

  const getEventIcon = (type: KnowledgeEventType) => {
    switch (type) {
      case 'Signal Triggered':
        return <Radio className="w-3.5 h-3.5 text-blue-400" />;
      case 'Recovery Updated':
        return <Shield className="w-3.5 h-3.5 text-emerald-400" />;
      case 'Decision Vector Shifted':
        return <Cpu className="w-3.5 h-3.5 text-indigo-400" />;
      case 'Portfolio Allocation Adjusted':
        return <TrendingUp className="w-3.5 h-3.5 text-amber-400" />;
      case 'Corporate Action Logged':
        return <FileText className="w-3.5 h-3.5 text-purple-400" />;
      case 'Watchlist Event':
        return <Eye className="w-3.5 h-3.5 text-zinc-400" />;
      case 'Thesis Modified':
        return <Sparkles className="w-3.5 h-3.5 text-yellow-400" />;
      case 'Lessons Identified':
        return <Info className="w-3.5 h-3.5 text-rose-400" />;
    }
  };

  const getImportanceBadge = (importance: string) => {
    switch (importance) {
      case 'Critical':
        return 'bg-red-950/40 text-red-400 border-red-900/50';
      case 'High':
        return 'bg-amber-950/40 text-amber-400 border-amber-900/50';
      case 'Medium':
        return 'bg-zinc-900 text-zinc-300 border-zinc-800';
      default:
        return 'bg-zinc-950 text-zinc-500 border-zinc-900';
    }
  };

  const toggleExpand = (id: string) => {
    if (expandedEventId === id) {
      setExpandedEventId(null);
    } else {
      setExpandedEventId(id);
      setSelectedEventId(id); // Connect to knowledge graph center selector
    }
  };

  return (
    <div className="space-y-4">
      {groupedEvents.length === 0 ? (
        <div className="bg-zinc-950/20 border border-zinc-900 rounded-xl p-8 text-center space-y-2">
          <Calendar className="w-8 h-8 text-zinc-600 mx-auto" />
          <h4 className="text-xs font-bold text-zinc-400 uppercase font-mono">No memory events matched</h4>
          <p className="text-[11px] text-zinc-500">
            Adjust your query constraints or select a different stock filters to load chronological traces.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedEvents.map(group => (
            <div key={group.dateLabel} className="space-y-3">
              {/* Day Header */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold font-mono text-zinc-400 uppercase tracking-wider bg-zinc-900/80 px-2.5 py-1 rounded-md border border-zinc-850">
                  {group.dateLabel}
                </span>
                <div className="h-[1px] bg-zinc-900 flex-1"></div>
              </div>

              {/* Day Events stack */}
              <div className="relative pl-4 border-l border-zinc-900 space-y-3">
                {group.events.map(event => {
                  const isExpanded = expandedEventId === event.id;
                  return (
                    <div 
                      key={event.id}
                      className={`bg-zinc-950/30 hover:bg-zinc-950/60 border rounded-xl transition-all duration-300 ${
                        isExpanded ? 'border-zinc-800 ring-1 ring-zinc-850' : 'border-zinc-900/60'
                      }`}
                    >
                      {/* Header Line */}
                      <div 
                        onClick={() => toggleExpand(event.id)}
                        className="p-3 flex items-center justify-between gap-4 cursor-pointer select-none"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {/* Circle Icon Badge */}
                          <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                            {getEventIcon(event.eventType)}
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-mono font-bold text-zinc-300">
                                {event.entityId}
                              </span>
                              <span className="text-[9px] font-mono text-zinc-500">
                                • {new Date(event.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                              </span>
                              <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border shrink-0 ${getImportanceBadge(event.importance)}`}>
                                {event.importance}
                              </span>
                            </div>
                            <h4 className="text-xs font-bold text-zinc-100 mt-1 truncate">
                              {event.title}
                            </h4>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[9px] font-mono text-zinc-500 font-bold hidden sm:inline">
                            {event.id}
                          </span>
                          {isExpanded ? <ChevronUp className="w-4 h-4 text-zinc-500" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                        </div>
                      </div>

                      {/* Expanded Section */}
                      {isExpanded && (
                        <div className="px-3 pb-4 pt-1 border-t border-zinc-900/50 space-y-4">
                          <div className="space-y-1">
                            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Audit Ingestion Summary:</span>
                            <p className="text-[11px] text-zinc-300 leading-relaxed">
                              {event.summary}
                            </p>
                          </div>

                          {event.details && (
                            <div className="bg-zinc-950/80 p-3 rounded-lg border border-zinc-900/85">
                              <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider font-mono block mb-1">Detailed Log Output:</span>
                              <p className="text-[11px] text-zinc-400 font-mono leading-relaxed whitespace-pre-wrap">
                                {event.details}
                              </p>
                            </div>
                          )}

                          {/* Connections / Tags Line */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-zinc-900/30 text-[10px]">
                            {/* Ingestion Info */}
                            <div className="space-y-1.5">
                              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono block">Citation Sources:</span>
                              <div className="flex items-center gap-1.5 text-zinc-300">
                                <Database className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                <span className="font-mono truncate">{event.source}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-zinc-400">
                                <Cpu className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                <span>Ingested by: <span className="font-mono text-zinc-300">{event.createdBy}</span></span>
                              </div>
                            </div>

                            {/* Signal/Recovery relations */}
                            <div className="space-y-1.5">
                              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono block">Linked Elements:</span>
                              <div className="flex flex-wrap gap-1">
                                {event.relatedSignals?.map(s => (
                                  <span key={s} className="bg-zinc-900 text-blue-400 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-[9px]">
                                    Signal: {s}
                                  </span>
                                ))}
                                {event.relatedRecovery?.map(r => (
                                  <span key={r} className="bg-zinc-900 text-emerald-400 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-[9px]">
                                    Recovery: {r}
                                  </span>
                                ))}
                                {event.relatedDecision?.map(d => (
                                  <span key={d} className="bg-zinc-900 text-indigo-400 border border-zinc-800 px-1.5 py-0.5 rounded font-mono text-[9px]">
                                    Decision: {d}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Tags block */}
                          {event.tags && event.tags.length > 0 && (
                            <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-zinc-900/30">
                              <Tag className="w-3 h-3 text-zinc-500 shrink-0" />
                              <div className="flex gap-1 flex-wrap">
                                {event.tags.map(tag => (
                                  <span key={tag} className="text-[8px] bg-zinc-900 hover:bg-zinc-850 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-850">
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
