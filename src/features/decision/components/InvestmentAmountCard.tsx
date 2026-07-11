/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DollarSign, Wallet, RefreshCw, AlertCircle, Info } from 'lucide-react';
import { useDecisionStore } from '../store/decision.store';
import { DecisionService } from '../services/decision.service';

export const InvestmentAmountCard: React.FC = () => {
  const { availableCash, setAvailableCash } = useDecisionStore();
  const [cashInput, setCashInput] = useState<string>(availableCash.toString());
  const [isEditing, setIsEditing] = useState(false);

  const model = DecisionService.getSuggestedAllocationModel(availableCash);

  const handleUpdateCash = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(cashInput.replace(/,/g, ''), 10);
    if (!isNaN(parsed) && parsed > 0) {
      setAvailableCash(parsed);
      setCashInput(parsed.toString());
      setIsEditing(false);
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm space-y-5">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Wallet className="w-5 h-5 text-emerald-400" />
            <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
              Amanah Suggested Investment Model
            </h4>
          </div>
          <p className="text-xs text-zinc-400">
            Calculated proportionally using multi-agent conviction weights and liquidity parameters.
          </p>
        </div>
      </div>

      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850">
        <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold block mb-1">
          Available Investment Cash Pool
        </span>
        {isEditing ? (
          <form onSubmit={handleUpdateCash} className="flex gap-2 items-center mt-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 font-mono text-sm">₦</span>
              <input
                type="text"
                value={cashInput}
                onChange={(e) => setCashInput(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-1.5 pl-7 pr-3 text-sm text-zinc-100 focus:outline-none focus:border-emerald-500 font-mono"
                placeholder="Enter amount"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-3 py-2 rounded-lg transition-colors cursor-pointer"
            >
              Apply
            </button>
            <button
              type="button"
              onClick={() => {
                setCashInput(availableCash.toString());
                setIsEditing(false);
              }}
              className="text-zinc-400 hover:text-zinc-200 text-xs px-2 py-1"
            >
              Cancel
            </button>
          </form>
        ) : (
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl font-bold font-mono text-zinc-100">
              ₦{availableCash.toLocaleString()}
            </span>
            <button
              onClick={() => setIsEditing(true)}
              className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium bg-emerald-950/40 px-2 py-1 rounded border border-emerald-900/30 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              Adjust Capital
            </button>
          </div>
        )}
      </div>

      <div className="space-y-3.5">
        <h5 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
          Suggested Actionable Allocations
        </h5>
        
        {model.allocations.length > 0 ? (
          <div className="space-y-3">
            {model.allocations.map((alloc) => (
              <div
                key={alloc.ticker}
                className="p-3 bg-zinc-950/60 rounded-lg border border-zinc-850 flex items-center justify-between hover:border-zinc-750 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-zinc-200 font-mono text-sm">{alloc.ticker}</span>
                    <span className="text-xs text-zinc-500 max-w-[140px] truncate">{alloc.name}</span>
                  </div>
                  <div className="w-32 bg-zinc-800 h-1.5 rounded-full overflow-hidden mt-2">
                    <div
                      className="bg-emerald-500 h-full rounded-full"
                      style={{ width: `${alloc.suggestedPercentage}%` }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold font-mono text-emerald-400 block">
                    ₦{alloc.suggestedAmount.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">
                    {alloc.suggestedPercentage}% target weight
                  </span>
                </div>
              </div>
            ))}

            {/* Cash Reserve Row */}
            <div className="p-3 bg-zinc-900/50 rounded-lg border border-zinc-850/50 border-dashed flex items-center justify-between">
              <div>
                <span className="font-bold text-zinc-400 font-mono text-xs uppercase tracking-wider">Cash Reserve</span>
                <span className="text-[10px] text-zinc-500 block">Strategic defensive cushion</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold font-mono text-zinc-300 block">
                  ₦{model.cashReserveAmount.toLocaleString()}
                </span>
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">
                  {model.cashReservePercentage}% safety cap
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-850 text-center">
            <AlertCircle className="w-6 h-6 text-amber-500 mx-auto mb-2" />
            <p className="text-xs text-zinc-400">No BUY or BUY GRADUALLY guidelines are active. High risk defensive cash-holding posture is maintained.</p>
          </div>
        )}
      </div>

      <div className="text-[10px] text-zinc-500 flex gap-1.5 items-start bg-zinc-950 p-3 rounded-lg border border-zinc-850">
        <Info className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          These suggested capital figures are computed statically based on current model allocation limits (max 15% to 25% single-asset exposure) to defend portfolio diversification against unexpected system shocks.
        </p>
      </div>
    </div>
  );
};
