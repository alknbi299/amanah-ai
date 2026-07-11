/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useSignals } from '../hooks/useSignals';
import { SignalHistoryEvent } from '../services/signalHistory.service';
import { 
  History, Search, AlertCircle, Calendar, PlusCircle, 
  XCircle, RefreshCw, BarChart2, CheckCircle2 
} from 'lucide-react';

export function SignalsHistoryView() {
  const { historyEvents } = useSignals();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | 'CREATED' | 'STATUS_CHANGE' | 'STRENGTH_CHANGE' | 'EXPIRED'>('ALL');

  const filteredEvents = historyEvents.filter(event => {
    const matchesSearch = 
      event.signalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.stockId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.reason.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesType = filterType === 'ALL' || event.eventType === filterType;

    return matchesSearch && matchesType;
  });

  const getEventBadge = (type: SignalHistoryEvent['eventType']) => {
    switch (type) {
      case 'CREATED':
        return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/40';
      case 'STATUS_CHANGE':
        return 'text-indigo-400 bg-indigo-950/40 border-indigo-900/40';
      case 'STRENGTH_CHANGE':
        return 'text-blue-400 bg-blue-950/40 border-blue-900/40';
      case 'EXPIRED':
        return 'text-orange-400 bg-orange-950/30 border-orange-900/20';
      default:
        return 'text-zinc-400 bg-zinc-900 border-zinc-800';
    }
  };

  const getEventIcon = (type: SignalHistoryEvent['eventType']) => {
    switch (type) {
      case 'CREATED':
        return <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />;
      case 'STATUS_CHANGE':
        return <RefreshCw className="w-3.5 h-3.5 text-indigo-400" />;
      case 'STRENGTH_CHANGE':
        return <BarChart2 className="w-3.5 h-3.5 text-blue-400" />;
      case 'EXPIRED':
        return <XCircle className="w-3.5 h-3.5 text-orange-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Upper header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-400" />
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
              Audit trails & Compliance logs
            </span>
          </div>
          <h1 className="text-3xl font-bold text-zinc-100 tracking-tight mt-1">
            Signals Audit Ledger
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Historical trace of multi-agent calculations, state changes, and compliance limit breaches.
          </p>
        </div>

        <div className="text-xs text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg flex items-center gap-2 font-mono">
          <span>{historyEvents.length} Historical State Events Captured</span>
        </div>
      </div>

      {/* Filter and Search Panel */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search audit trail by asset ticker, signal name, or event keywords..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 font-sans"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="bg-zinc-900 text-xs text-zinc-300 border border-zinc-800 rounded-xl px-3 py-2 focus:outline-none focus:border-zinc-700 font-mono"
          >
            <option value="ALL">All Event Types</option>
            <option value="CREATED">Created</option>
            <option value="STATUS_CHANGE">Status Changes</option>
            <option value="STRENGTH_CHANGE">Strength Changes</option>
            <option value="EXPIRED">Expirations</option>
          </select>
        </div>
      </div>

      {/* Main Audit Timeline Grid */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-md">
        {filteredEvents.length === 0 ? (
          <div className="p-12 text-center text-zinc-500 text-xs space-y-2">
            <AlertCircle className="w-8 h-8 text-zinc-600 mx-auto" />
            <p className="font-semibold text-zinc-400">No historical events found matching filters.</p>
            <p className="text-zinc-500">Try loosening your search query or choosing another event filter type.</p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-850">
            {filteredEvents.map((event) => (
              <div 
                key={event.id}
                className="p-4 sm:p-5 hover:bg-zinc-850/30 transition-all flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  {/* Icon indicator */}
                  <div className="p-2 bg-zinc-950 rounded-lg border border-zinc-850 shrink-0 mt-0.5">
                    {getEventIcon(event.eventType)}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold font-mono text-zinc-100 text-xs bg-zinc-950 px-2 py-0.5 rounded border border-zinc-850">
                        {event.stockId}
                      </span>
                      <h4 className="text-sm font-bold text-zinc-200">
                        {event.signalName}
                      </h4>
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                      {event.reason}
                    </p>

                    {/* From-To comparison pills */}
                    <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 pt-1.5">
                      <span>Shift:</span>
                      <span className="bg-zinc-950 px-2 py-0.5 rounded border border-zinc-850 text-zinc-400">{event.fromValue}</span>
                      <span>➔</span>
                      <span className="bg-zinc-950 px-2 py-0.5 rounded border border-zinc-850 text-zinc-200 font-bold">{event.toValue}</span>
                    </div>
                  </div>
                </div>

                {/* Event timestamp & classification badge */}
                <div className="flex sm:flex-col items-start sm:items-end justify-between sm:justify-start gap-2 text-right shrink-0">
                  <span className={`text-[9px] font-bold uppercase font-mono px-2 py-1 rounded border tracking-wider ${getEventBadge(event.eventType)}`}>
                    {event.eventType}
                  </span>
                  
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-mono">
                    <Calendar className="w-3 h-3 text-zinc-600" />
                    <span>
                      {new Date(event.timestamp).toLocaleDateString()} {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
