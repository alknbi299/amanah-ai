/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AlertTriangle, ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';

interface CounterargumentProps {
  counterEvidence: string[];
  risks: string[];
  entityId: string;
}

export const CounterargumentCard: React.FC<CounterargumentProps> = ({
  counterEvidence,
  risks,
  entityId,
}) => {
  return (
    <div className="bg-zinc-950 border border-red-950/40 rounded-3xl p-6 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-zinc-850 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-red-400 font-mono">
              Analytical Counterargument™
            </span>
          </div>
          <h3 className="text-sm font-bold tracking-tight text-zinc-200 mt-1">
            "What evidence argues against this conclusion?" ({entityId})
          </h3>
        </div>
        <span className="text-[9px] bg-red-950/20 text-red-400 border border-red-900/30 px-2 py-0.5 rounded font-mono font-bold uppercase">
          Fiduciary Challenge Mode
        </span>
      </div>

      <p className="text-xs text-zinc-400 leading-relaxed font-sans">
        In compliance with high-integrity ethical standards, every analytical conclusion must argue against itself. The list below isolates the specific headwinds, negative evidence points, and friction factors that could invalidate the primary thesis.
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Negative Evidence */}
        <div className="bg-zinc-900/40 border border-zinc-850 p-4.5 rounded-2xl space-y-3">
          <span className="text-[10px] font-mono text-red-400/90 uppercase tracking-widest font-bold block">
            Counter-Evidence Factors
          </span>
          <ul className="space-y-2.5">
            {counterEvidence.length === 0 ? (
              <li className="text-[11px] text-zinc-500 font-sans italic">No prominent negative evidence logged in current telemetry.</li>
            ) : (
              counterEvidence.map((point, index) => (
                <li key={index} className="flex gap-2 items-start text-xs text-zinc-300 leading-relaxed font-sans">
                  <ShieldAlert className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Core Risks */}
        <div className="bg-zinc-900/40 border border-zinc-850 p-4.5 rounded-2xl space-y-3">
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold block">
            Core Invalidating Risks
          </span>
          <ul className="space-y-2.5">
            {risks.length === 0 ? (
              <li className="text-[11px] text-zinc-500 font-sans italic">No severe system risks flagged at this timestamp.</li>
            ) : (
              risks.map((risk, index) => (
                <li key={index} className="flex gap-2 items-start text-xs text-zinc-300 leading-relaxed font-sans">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <span>{risk}</span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* Counterargument Rule Note */}
      <div className="bg-zinc-900/30 border border-zinc-850/50 rounded-xl p-3 flex items-start gap-2.5 text-[10px] font-mono text-zinc-500 leading-relaxed">
        <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
        <span>
          <strong>Prudence Constraint:</strong> If any counter-evidence expands by 150%+ in weighted density, the active strategy is programmatically triggered to force an emergency holding audit cycle.
        </span>
      </div>
    </div>
  );
};
