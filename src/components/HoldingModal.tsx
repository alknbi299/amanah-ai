/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useForm } from 'react-hook-form';
import { usePortfolioStore } from '../store/portfolioStore';
import { X, Sparkles, AlertCircle } from 'lucide-react';

interface HoldingFormInputs {
  stockTicker: string;
  units: number;
  averageCost: number;
}

interface HoldingModalProps {
  isOpen: boolean;
  onClose: () => void;
  editTicker?: string | null;
}

export default function HoldingModal({ isOpen, onClose, editTicker }: HoldingModalProps) {
  const { stocks, holdings, addHolding, updateHolding, deleteHolding } = usePortfolioStore();
  
  const existingHolding = editTicker ? holdings.find(h => h.stockTicker === editTicker) : null;
  const currentStock = editTicker ? stocks.find(s => s.ticker === editTicker) : null;

  const { register, handleSubmit, setValue, watch, formState: { errors }, reset } = useForm<HoldingFormInputs>({
    defaultValues: {
      stockTicker: editTicker || '',
      units: existingHolding?.units || 0,
      averageCost: existingHolding?.averageCost || 0,
    }
  });

  React.useEffect(() => {
    if (isOpen) {
      reset({
        stockTicker: editTicker || stocks[0]?.ticker || '',
        units: existingHolding?.units || 0,
        averageCost: existingHolding?.averageCost || 0,
      });
    }
  }, [isOpen, editTicker, existingHolding, reset, stocks]);

  const selectedTicker = watch('stockTicker');
  const selectedStock = stocks.find(s => s.ticker === selectedTicker);

  if (!isOpen) return null;

  const onSubmit = (data: HoldingFormInputs) => {
    if (editTicker) {
      updateHolding(data.stockTicker, Number(data.units), Number(data.averageCost));
    } else {
      addHolding({
        stockTicker: data.stockTicker,
        units: Number(data.units),
        averageCost: Number(data.averageCost),
        purchaseDate: new Date().toISOString().split('T')[0]
      });
    }
    onClose();
  };

  const handleDelete = () => {
    if (editTicker) {
      deleteHolding(editTicker);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="relative w-full max-w-md overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl transition-all">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
          <div>
            <h3 className="text-lg font-semibold text-zinc-950 dark:text-white font-display">
              {editTicker ? 'Edit Portfolio Asset' : 'Add Halal NGX Asset'}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {editTicker ? 'Modify your holding details' : 'Incorporate a new Shariah-audited holding'}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
          {/* Stock Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Select NGX Ticker
            </label>
            {editTicker ? (
              <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800 rounded-xl">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold font-mono text-sm">
                    {currentStock?.ticker.substring(0, 2)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">{currentStock?.ticker}</div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">{currentStock?.name}</div>
                  </div>
                </div>
                <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-medium bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-900/50 rounded-full">
                  🌿 {currentStock?.halalStatus}
                </span>
              </div>
            ) : (
              <select
                {...register('stockTicker', { required: true })}
                className="w-full p-3 text-sm bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:text-white outline-hidden transition-all"
              >
                {stocks.map((stock) => (
                  <option key={stock.ticker} value={stock.ticker}>
                    {stock.ticker} - {stock.name} ({stock.halalStatus})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Shariah compliance warning if selecting non-halal */}
          {selectedStock?.halalStatus === 'Non-Halal' && (
            <div className="flex items-start gap-2.5 p-3.5 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 rounded-xl">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-red-800 dark:text-red-400">Shariah Screening Alert</h4>
                <p className="text-[11px] text-red-700 dark:text-red-300 mt-0.5 leading-relaxed">
                  {selectedStock.halalReason}
                </p>
              </div>
            </div>
          )}

          {selectedStock?.halalStatus === 'Halal' && (
            <div className="flex items-start gap-2.5 p-3.5 bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100/50 dark:border-emerald-900/20 rounded-xl">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-emerald-800 dark:text-emerald-400">Halal Screening Active</h4>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-300 mt-0.5 leading-relaxed">
                  Passes all debt, interest income, and cash audit parameters. Purge ratio is ~{selectedStock.shariahComplianceDetails?.interestIncomeRatio || 0}%.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            {/* Units */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Number of Units
              </label>
              <input
                type="number"
                step="any"
                placeholder="e.g. 150"
                {...register('units', { required: true, min: 0.0001 })}
                className="w-full p-3 text-sm bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:text-white outline-hidden transition-all"
              />
              {errors.units && <span className="text-[10px] text-red-500">Invalid quantity</span>}
            </div>

            {/* Average Cost */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Average Cost (₦)
              </label>
              <input
                type="number"
                step="any"
                placeholder="e.g. 245.50"
                {...register('averageCost', { required: true, min: 0.01 })}
                className="w-full p-3 text-sm bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:text-white outline-hidden transition-all"
              />
              {errors.averageCost && <span className="text-[10px] text-red-500">Price required</span>}
            </div>
          </div>

          {/* Value Summary Indicator */}
          {selectedStock && watch('units') > 0 && watch('averageCost') > 0 && (
            <div className="p-3 bg-zinc-50 dark:bg-zinc-800/30 rounded-xl border border-zinc-100 dark:border-zinc-800 flex justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <span>Total Position Cost:</span>
              <span className="font-semibold text-zinc-850 dark:text-zinc-200">
                ₦{(watch('units') * watch('averageCost')).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            {editTicker && (
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2.5 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-950/40 rounded-xl transition-all"
              >
                Delete
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-350 bg-zinc-100 dark:bg-zinc-850 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs hover:shadow-md transition-all duration-150"
            >
              {editTicker ? 'Save Changes' : 'Add Position'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
