/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CheckCircle2, AlertTriangle, EyeOff, ShieldCheck, Award, MessageSquareQuote, Layers } from 'lucide-react';
import { ConfidenceLevel } from '../types/decision.types';

interface DecisionExplainabilityProps {
  whyText: string;
  supportingEvidence: string[];
  signalsUsed: string[];
  signalsIgnored: string[];
  missingInformation: string[];
  confidence: ConfidenceLevel;
  confidenceScore: number;
}

export const DecisionExplainability: React.FC<DecisionExplainabilityProps> = ({
  whyText,
  supportingEvidence,
  signalsUsed,
  signalsIgnored,
  missingInformation,
  confidence,
  confidenceScore
}) => {
  const getConfidenceColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/30';
    if (score >= 75) return 'text-blue-400 bg-blue-950/40 border-blue-900/30';
    return 'text-amber-400 bg-amber-950/40 border-amber-900/30';
  };

  return (
    <div className="space-y-6">
      {/* Overview Block */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-start gap-4">
          <div className="flex items-center gap-2">
            <MessageSquareQuote className="w-5 h-5 text-emerald-400" />
            <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
              Recommendation Deep-Dive & Justification
            </h4>
          </div>
          <div className={`text-xs px-3 py-1 rounded-full border font-bold ${getConfidenceColor(confidenceScore)}`}>
            {confidence} Confidence ({confidenceScore}%)
          </div>
        </div>

        <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-950 p-4 rounded-lg border border-zinc-850">
          {whyText}
        </p>

        {/* Confidence Progress Meter */}
        <div className="space-y-1 pt-2">
          <div className="flex justify-between text-xs font-semibold text-zinc-400">
            <span>Decision Trust Score</span>
            <span className="font-mono text-zinc-200">{confidenceScore}/100</span>
          </div>
          <div className="w-full bg-zinc-850 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500`}
              style={{
                width: `${confidenceScore}%`,
                backgroundColor: confidenceScore >= 90 ? '#10b981' : confidenceScore >= 75 ? '#3b82f6' : '#f59e0b'
              }}
            />
          </div>
        </div>
      </div>

      {/* Structured Evidence Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Supporting Evidence */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <h5 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
              Empirical Supporting Evidence
            </h5>
          </div>
          <ul className="space-y-2.5">
            {supportingEvidence.map((evidence, idx) => (
              <li key={idx} className="text-xs text-zinc-300 flex items-start gap-2 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <span>{evidence}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Missing Information */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h5 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
              Known Information Gaps / Omissions
            </h5>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed mb-1">
            Any professional decision model operates with constraints. The system identifies these gaps to assist future human governance audits.
          </p>
          <ul className="space-y-2.5">
            {missingInformation.map((info, idx) => (
              <li key={idx} className="text-xs text-zinc-300 flex items-start gap-2 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <span>{info}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Signals Analysis: Used vs Ignored */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
            Signal Pipeline Audit Log
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Signals Actively Processed</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {signalsUsed.map((signal, idx) => (
                <span
                  key={idx}
                  className="text-[11px] bg-emerald-950/20 text-emerald-300 border border-emerald-900/30 px-2 py-0.5 rounded"
                >
                  {signal}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-1.5">
              <EyeOff className="w-3.5 h-3.5 text-zinc-500" />
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Signals Filtered / Ignored</span>
            </div>
            <p className="text-[10px] text-zinc-500 leading-relaxed mb-1">
              High-frequency micro-volatility and unsourced online rumors are bypassed to isolate the long-term Shariah fundamental thesis.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {signalsIgnored.map((signal, idx) => (
                <span
                  key={idx}
                  className="text-[11px] bg-zinc-800/40 text-zinc-500 border border-zinc-800 px-2 py-0.5 rounded font-mono"
                >
                  {signal}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
