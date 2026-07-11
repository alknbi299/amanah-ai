/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AlertTriangle, ShieldAlert, Calendar } from 'lucide-react';

interface CounterargumentCardProps {
  counterarguments: string[];
  risks: string[];
  suggestedReviewDate: string;
}

export const CounterargumentCard: React.FC<CounterargumentCardProps> = ({
  counterarguments,
  risks,
  suggestedReviewDate
}) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <ShieldAlert className="w-5 h-5 text-red-400" />
          <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
            Critical Counterargument Matrix
          </h4>
        </div>
        <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
          To combat confirmation bias and ensure absolute objectivity, the engine presents the anti-thesis arguments challenging this recommendation.
        </p>

        {counterarguments && counterarguments.length > 0 ? (
          <ul className="space-y-3">
            {counterarguments.map((arg, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-zinc-300 bg-zinc-950 p-3 rounded-lg border border-zinc-850">
                <span className="text-red-400 font-mono text-xs mt-0.5 select-none">#{idx + 1}</span>
                <span className="leading-relaxed">{arg}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-zinc-500 italic">No counterarguments registered in current framework logic.</p>
        )}
      </div>

      <div className="border-t border-zinc-800 pt-5">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <h5 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            Systemic Regulatory & Macro Risks
          </h5>
        </div>
        <div className="flex flex-wrap gap-2">
          {risks.map((risk, idx) => (
            <span
              key={idx}
              className="text-xs bg-red-950/40 text-red-300 border border-red-900/50 px-2.5 py-1 rounded-full font-medium"
            >
              {risk}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-zinc-800 pt-5">
        <div className="flex items-center gap-3 bg-zinc-950 p-4 rounded-lg border border-zinc-850">
          <Calendar className="w-5 h-5 text-zinc-400" />
          <div>
            <span className="text-xs text-zinc-500 block uppercase tracking-widest font-semibold">
              Suggested Review Timeline
            </span>
            <span className="text-sm text-zinc-200 font-medium">
              {suggestedReviewDate || 'Next quarterly audit loop'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
