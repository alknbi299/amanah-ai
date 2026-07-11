/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Alert } from '../types';
import { 
  AlertCircle, ShieldAlert, CheckCircle2, Info, ChevronRight, Calendar, 
  BookOpen, BrainCircuit, Landmark, BarChart2, CheckSquare, Sparkles, X, Trash2
} from 'lucide-react';

interface AlertDetailsViewProps {
  alert: Alert;
  onClose: () => void;
  onMarkRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function AlertDetailsView({ alert, onClose, onMarkRead, onDelete }: AlertDetailsViewProps) {
  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          bg: 'bg-rose-50 dark:bg-rose-950/20 border-rose-500/20',
          text: 'text-rose-700 dark:text-rose-400',
          icon: <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />
        };
      case 'warning':
        return {
          bg: 'bg-amber-50 dark:bg-amber-950/20 border-amber-500/20',
          text: 'text-amber-700 dark:text-amber-400',
          icon: <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
        };
      case 'success':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-500/20',
          text: 'text-emerald-700 dark:text-emerald-400',
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        };
      default:
        return {
          bg: 'bg-blue-50 dark:bg-blue-950/20 border-blue-500/20',
          text: 'text-blue-700 dark:text-blue-400',
          icon: <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        };
    }
  };

  const styles = getSeverityStyles(alert.severity);

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xs relative">
      {/* Header controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${styles.bg} ${styles.text}`}>
            {alert.type.replace('_', ' ')}
          </span>
          <span className="text-[10px] text-zinc-400 font-mono flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(alert.timestamp).toLocaleString()}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!alert.readStatus && (
            <button
              onClick={() => onMarkRead(alert.id)}
              className="px-2.5 py-1.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 rounded-lg border border-zinc-200 dark:border-zinc-700 cursor-pointer"
            >
              Mark Read
            </button>
          )}
          <button
            onClick={() => onDelete(alert.id)}
            className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/10 rounded-lg text-zinc-400 hover:text-rose-600 cursor-pointer"
            title="Delete Alert"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
            title="Close details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Alert Banner */}
      <div className={`p-5 rounded-2xl border flex items-start gap-3.5 ${styles.bg}`}>
        <div className="shrink-0 mt-0.5">
          {styles.icon}
        </div>
        <div className="space-y-1.5">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-white leading-snug">
            {alert.title}
          </h2>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-450 leading-relaxed">
            {alert.summary}
          </p>
        </div>
      </div>

      {/* Detail Modules (Answers: Why am I receiving this, what changed, etc.) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Why it matters / Explanation */}
        <div className="p-4 bg-zinc-50/50 dark:bg-zinc-850/10 border border-zinc-100 dark:border-zinc-800/80 rounded-xl space-y-2">
          <h3 className="text-xs font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 font-display">
            <BookOpen className="w-4 h-4 text-emerald-600" />
            Why am I receiving this?
          </h3>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            {alert.explanation}
          </p>
        </div>

        {/* Suggestion / Recommendations */}
        <div className="p-4 bg-zinc-50/50 dark:bg-zinc-850/10 border border-zinc-100 dark:border-zinc-800/80 rounded-xl space-y-2">
          <h3 className="text-xs font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 font-display">
            <CheckSquare className="w-4 h-4 text-emerald-600" />
            Suggested Next Actions
          </h3>
          <p className="text-[11px] text-zinc-450 leading-relaxed">
            {alert.recommendation}
          </p>
        </div>
      </div>

      {/* Supporting Evidence Block */}
      <div className="p-5 border border-zinc-150 dark:border-zinc-800/80 rounded-2xl space-y-3">
        <h3 className="text-xs font-bold text-zinc-950 dark:text-white flex items-center gap-1.5 font-display">
          <Landmark className="w-4 h-4 text-emerald-600" />
          Supporting Compliance Evidence
        </h3>
        <p className="text-[11px] text-zinc-400 leading-relaxed font-mono p-3.5 bg-zinc-50 dark:bg-zinc-850/30 rounded-xl border border-zinc-100 dark:border-zinc-800">
          {alert.supportingEvidence}
        </p>
      </div>

      {/* Linked Cross-reference Context */}
      <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
        <span className="text-[9px] font-bold text-zinc-450 uppercase tracking-widest block">Linked Core Intelligence Context</span>
        
        <div className="flex flex-wrap gap-2">
          {alert.relatedHolding && (
            <div className="px-3 py-1.5 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-200 dark:border-zinc-750 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 rounded-lg flex items-center gap-1.5">
              <BarChart2 className="w-3.5 h-3.5 text-blue-500" />
              <span>Asset: <strong className="font-mono text-zinc-900 dark:text-white">{alert.relatedHolding}</strong></span>
            </div>
          )}

          {alert.relatedRecovery && (
            <div className="px-3 py-1.5 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-200 dark:border-zinc-750 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 rounded-lg flex items-center gap-1.5">
              <BrainCircuit className="w-3.5 h-3.5 text-purple-500 animate-pulse" />
              <span>Recovery Intelligence node</span>
            </div>
          )}

          {alert.relatedCommittee && (
            <div className="px-3 py-1.5 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-200 dark:border-zinc-750 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 rounded-lg flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Investment Committee verdict ledger</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
