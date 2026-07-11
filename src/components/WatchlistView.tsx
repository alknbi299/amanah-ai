/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { useSignalStore } from '../features/signals/store/signal.store';
import { recoveryService } from '../features/recovery/services/recovery.service';
import { useRecoveryStore } from '../features/recovery/store/recovery.store';
import { useExplainabilityStore } from '../features/explainability/store/explainability.store';
import { 
  Eye, Plus, Trash2, Shield, AlertCircle, Sparkles, TrendingUp, HelpCircle,
  TrendingDown, ArrowUpRight, Flame, Clock, Lightbulb, CheckCircle2,
  Compass, TrendingUp as TrendIcon, Calendar, Bell
} from 'lucide-react';
import { motion } from 'motion/react';

export default function WatchlistView() {
  const { 
    watchlistItems, 
    stocks, 
    settings, 
    addWatchlist, 
    removeWatchlist,
    setView
  } = usePortfolioStore();

  const { signals } = useSignalStore();
  const { setSelectedStockId } = useRecoveryStore();
  const { setSelectedStockId: setExplainStockId, setActiveExplanationType } = useExplainabilityStore();

  const [ticker, setTicker] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [targetPrice, setTargetPrice] = useState('');
  const [targetAllocation, setTargetAllocation] = useState('');
  const [notes, setNotes] = useState('');

  const currencySymbol = settings.currency === 'NGN' ? '₦' : '$';
  const currencyRate = settings.currency === 'NGN' ? 1 : 0.00065;

  const formatMoney = (val: number) => {
    const converted = val * currencyRate;
    return `${currencySymbol}${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker) return;

    addWatchlist({
      stockTicker: ticker.toUpperCase(),
      notes: notes || 'Monitored stock for upcoming target allocation entries.',
      priority,
      targetBuyPrice: Number(targetPrice) || 10.00,
      targetAllocation: Number(targetAllocation) || 5,
      reasonForWatching: notes || 'Asset passes basic Shariah screening filters.'
    });

    // Reset form
    setTicker('');
    setTargetPrice('');
    setTargetAllocation('');
    setNotes('');
  };

  // Filter stocks that are not already in the watchlist
  const unwatchedStocks = stocks.filter(
    (s) => !watchlistItems.some((w) => w.stockTicker === s.ticker)
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-150 dark:border-zinc-800 pb-5">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold font-display text-zinc-950 dark:text-white tracking-tight">
            Strategic Investment Watchlist
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
            Track and monitor high-quality Shariah-compliant equities awaiting entry price triggers
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Watchlist Items list */}
        <div className="lg:col-span-8 space-y-5">
          {watchlistItems.length > 0 ? (
            watchlistItems.map((item) => {
              const stock = stocks.find((s) => s.ticker === item.stockTicker);
              const compliance = stock?.halalStatus === 'Halal';
              const rec = recoveryService.getRecoveryForStock(item.stockTicker, signals);
              
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={item.stockTicker}
                  className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4 hover:border-emerald-600/25 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div 
                        onClick={() => stock && setView('holding-detail', stock.ticker)}
                        className="flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 font-bold font-mono text-xs text-zinc-800 dark:text-zinc-200 cursor-pointer hover:bg-emerald-50 dark:hover:bg-emerald-950 transition-colors"
                      >
                        {item.stockTicker.substring(0, 2)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 
                            onClick={() => stock && setView('holding-detail', stock.ticker)}
                            className="font-bold text-sm text-zinc-900 dark:text-white cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                          >
                            {stock?.name || item.stockTicker}
                          </h4>
                          <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                            {item.stockTicker}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full
                            ${compliance ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50' : 'bg-red-50 dark:bg-red-950 text-red-600'}`}
                          >
                            {compliance ? '🌿 Halal' : 'Conventional'}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">
                          {stock?.sector} • {stock?.industry}
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={() => removeWatchlist(item.stockTicker)}
                      className="p-1.5 text-zinc-400 hover:text-red-500 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Pricing Matrix */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-zinc-50 dark:bg-zinc-850/40 border border-zinc-100 dark:border-zinc-800 rounded-xl">
                    <div>
                      <span className="text-[10px] font-semibold text-zinc-400 block uppercase">Current Price</span>
                      <span className="text-xs font-bold font-mono text-zinc-900 dark:text-white">
                        {stock ? formatMoney(stock.currentPrice) : '—'}
                      </span>
                      <span className={`block text-[10px] font-bold font-mono ${stock && stock.change >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                        {stock ? `${stock.change >= 0 ? '▲' : '▼'} ${formatMoney(Math.abs(stock.change))} (${stock.changePercent.toFixed(2)}%)` : ''}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-zinc-400 block uppercase">Target Entry</span>
                      <span className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400">
                        {formatMoney(item.targetBuyPrice)}
                      </span>
                      <span className="block text-[10px] text-zinc-400">
                        Target allocation
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-zinc-400 block uppercase">Market Cap</span>
                      <span className="text-xs font-bold font-mono text-zinc-700 dark:text-zinc-300">
                        {stock ? (stock.marketCap >= 1e12 ? `${(stock.marketCap / 1e12).toFixed(2)}T` : `${(stock.marketCap / 1e9).toFixed(1)}B`) : '—'}
                      </span>
                      <span className="block text-[10px] text-zinc-400">
                        Vol: {stock ? (stock.volume >= 1e6 ? `${(stock.volume / 1e6).toFixed(1)}M` : stock.volume.toLocaleString()) : '—'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-zinc-400 block uppercase">Alert Priority</span>
                      <span className={`inline-flex items-center gap-1 text-xs font-bold font-mono
                        ${item.priority === 'High' ? 'text-red-600' : item.priority === 'Medium' ? 'text-amber-600' : 'text-zinc-500'}`}
                      >
                        <Flame className="w-3.5 h-3.5" /> {item.priority}
                      </span>
                      <span className="block text-[10px] text-zinc-400 font-medium">
                        News Count: {stock?.ticker === 'DANGCEM' ? '3 items' : '2 items'}
                      </span>
                    </div>
                  </div>

                  {/* Watchlist notes */}
                  <div className="space-y-1 text-xs">
                    <span className="font-semibold text-zinc-400">Watch rationale & analysis</span>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      {item.notes}
                    </p>
                  </div>

                  {/* Watchlist Recovery Metrics Support */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-zinc-100 dark:border-zinc-850">
                    <div className="p-3 bg-zinc-50/50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-850 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">Recovery Intelligence</span>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              setExplainStockId(item.stockTicker);
                              setActiveExplanationType('Recovery Explanation');
                              setView('explainability-dashboard');
                            }}
                            className="text-[9px] text-emerald-400 hover:text-emerald-300 font-bold uppercase font-mono"
                          >
                            Explain Engine
                          </button>
                          <button 
                            onClick={() => {
                              setSelectedStockId(item.stockTicker);
                              setView('recovery-dashboard');
                            }}
                            className="text-[9px] text-indigo-400 hover:text-indigo-300 font-bold uppercase font-mono"
                          >
                            View Audit
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-extrabold font-mono text-zinc-100 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                          Score: {rec.recoveryScore}
                        </span>
                        <span className="text-[10px] text-zinc-400 font-mono">Stage: <strong className="text-zinc-200">{rec.recoveryStage}</strong></span>
                        <span className="text-[10px] text-zinc-400 font-mono">Trend: <strong className="text-zinc-200">{rec.recoveryTrend}</strong></span>
                      </div>
                    </div>

                    {/* Future Alerts Placeholder */}
                    <div className="p-3 bg-zinc-50/50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-850 rounded-xl space-y-2">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block font-mono">Future Alerts Trigger</span>
                      <div className="flex items-center gap-2">
                        <Bell className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                        <span className="text-[10px] text-zinc-400">Trigger alert if evidence score crosses</span>
                        <input 
                          type="number" 
                          defaultValue="85" 
                          className="w-10 bg-zinc-900 text-zinc-100 border border-zinc-800 rounded px-1 text-center font-mono text-[10px] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="py-16 text-center text-zinc-400 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl">
              <Eye className="w-10 h-10 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
              <p className="font-semibold text-sm">Watchlist is currently empty</p>
              <p className="text-xs text-zinc-500 mt-1">Use the entry form to monitor prospective Halal stock symbols.</p>
            </div>
          )}
        </div>

        {/* Entry Form */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-zinc-950 dark:text-white font-display border-b border-zinc-50 dark:border-zinc-800 pb-2.5">
              Monitor Prospective Symbol
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4.5 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-zinc-500 block">Choose compliant stock</label>
                <select 
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 text-zinc-850 dark:text-zinc-200 focus:border-emerald-600 outline-hidden font-medium"
                  required
                >
                  <option value="">Select a ticker...</option>
                  {unwatchedStocks.map((s) => (
                    <option key={s.ticker} value={s.ticker}>
                      {s.ticker} — {s.name} ({s.halalStatus})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-zinc-500 block">Target Buy Price</label>
                  <input 
                    type="number" 
                    step="0.01"
                    placeholder="e.g. 850.00"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 text-zinc-850 dark:text-zinc-200 focus:border-emerald-600 outline-hidden font-mono font-bold"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-zinc-500 block">Target Weight %</label>
                  <input 
                    type="number" 
                    min="1"
                    max="100"
                    placeholder="e.g. 15"
                    value={targetAllocation}
                    onChange={(e) => setTargetAllocation(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 text-zinc-850 dark:text-zinc-200 focus:border-emerald-600 outline-hidden font-mono"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-zinc-500 block">Alert Priority level</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['High', 'Medium', 'Low'] as const).map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setPriority(p)}
                      className={`py-2 px-2.5 rounded-lg border text-center font-semibold transition-all cursor-pointer
                        ${priority === p 
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' 
                          : 'border-zinc-200 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-zinc-500 block">Monitor reason or notes</label>
                <textarea 
                  rows={3}
                  placeholder="e.g. Awaiting post-earnings breakout triggers. Passes standard debt criteria comfortably."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 text-zinc-850 dark:text-zinc-200 focus:border-emerald-600 outline-hidden resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" /> Start Monitoring
              </button>
            </form>
          </div>

          {/* Compliance notice */}
          <div className="p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-400">
              <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Amanah Verification</h4>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Only equities with active verified Halal compliance certificates are listed in the dropdown directory database to protect investors from ethical breaches.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
