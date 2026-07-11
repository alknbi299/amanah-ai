/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { 
  Target, Plus, Trash2, Edit3, Shield, ArrowUpRight, CheckCircle2,
  Calendar, Flame, Coins, Award, Trophy, Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

export default function GoalsView() {
  const { 
    goals, 
    settings, 
    addGoal, 
    deleteGoal, 
    updateGoalProgress, 
    getPortfolioStats 
  } = usePortfolioStore();

  const stats = getPortfolioStats();
  
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [category, setCategory] = useState<any>('portfolio_value');

  const [activeEditingId, setActiveEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState('');

  const currencySymbol = settings.currency === 'NGN' ? '₦' : '$';
  const currencyRate = settings.currency === 'NGN' ? 1 : 0.00065;

  const formatMoney = (val: number) => {
    const converted = val * currencyRate;
    return `${currencySymbol}${converted.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !targetAmount) return;

    addGoal({
      title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount) || 0,
      targetDate: targetDate || new Date().toISOString().split('T')[0],
      category
    });

    setTitle('');
    setTargetAmount('');
    setCurrentAmount('');
    setTargetDate('');
  };

  const handleSaveProgress = (id: string) => {
    if (!editingValue) return;
    updateGoalProgress(id, Number(editingValue));
    setActiveEditingId(null);
    setEditingValue('');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-150 dark:border-zinc-800 pb-5">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold font-display text-zinc-950 dark:text-white tracking-tight">
            Financial & Halal Wealth Goals
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
            Build disciplined saving habits, monitor long-term retirement targets, and trace passive Halal dividend payouts
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Goals listing */}
        <div className="lg:col-span-8 space-y-5">
          {goals.map((goal) => {
            const isEditing = activeEditingId === goal.id;
            
            return (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={goal.id}
                className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4 hover:border-emerald-600/25 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl mt-0.5">
                      {goal.category === 'portfolio_value' ? <Trophy className="w-5 h-5 text-emerald-600 dark:text-emerald-400" /> :
                       goal.category === 'monthly_dividend' ? <Coins className="w-5 h-5 text-amber-600 dark:text-amber-400" /> :
                       goal.category === 'emergency_fund' ? <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" /> :
                       <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-zinc-900 dark:text-white font-display">
                        {goal.title}
                      </h4>
                      <div className="flex items-center gap-3 text-[11px] text-zinc-400 dark:text-zinc-500 mt-1">
                        <span className="capitalize font-semibold text-zinc-500 dark:text-zinc-400">
                          {goal.category.replace('_', ' ')}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> Target: {goal.targetDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        if (isEditing) {
                          handleSaveProgress(goal.id);
                        } else {
                          setActiveEditingId(goal.id);
                          setEditingValue(String(goal.currentAmount));
                        }
                      }}
                      className="p-1.5 text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      {isEditing ? <span className="text-[10px] font-bold text-emerald-600">Save</span> : <Edit3 className="w-3.5 h-3.5" />}
                    </button>
                    <button 
                      onClick={() => deleteGoal(goal.id)}
                      className="p-1.5 text-zinc-400 hover:text-red-500 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Progress Visual Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-baseline text-xs font-mono">
                    <span className="text-zinc-400 dark:text-zinc-500">Progress Index</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{goal.progressPercent}%</span>
                  </div>
                  <div className="h-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-linear-to-r from-emerald-500 to-emerald-600 rounded-full" 
                      style={{ width: `${Math.min(100, goal.progressPercent)}%` }}
                    />
                  </div>
                </div>

                {/* Value statistics details */}
                <div className="flex items-center justify-between text-xs p-3 bg-zinc-50 dark:bg-zinc-850/40 border border-zinc-100 dark:border-zinc-800 rounded-xl">
                  <div>
                    <span className="text-[10px] text-zinc-400 uppercase block font-semibold">Accumulated</span>
                    {isEditing ? (
                      <input 
                        type="number"
                        className="p-1 max-w-[120px] rounded border border-zinc-200 bg-white text-zinc-900 font-mono text-xs font-bold"
                        value={editingValue}
                        onChange={(e) => setEditingValue(e.target.value)}
                        onBlur={() => handleSaveProgress(goal.id)}
                        autoFocus
                      />
                    ) : (
                      <span className="font-bold text-zinc-900 dark:text-white font-mono">
                        {formatMoney(goal.currentAmount)}
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-400 uppercase block font-semibold">Milestone Target</span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">
                      {formatMoney(goal.targetAmount)}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Set New Goal panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-zinc-950 dark:text-white font-display border-b border-zinc-50 dark:border-zinc-800 pb-2.5">
              Formulate New Milestone
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-zinc-500 block">Goal Title / Milestone</label>
                <input 
                  type="text" 
                  placeholder="e.g. Accumulate ₦5,000,000"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 text-zinc-850 dark:text-zinc-200 focus:border-emerald-600 outline-hidden font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-zinc-500 block">Target Amount</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 5000000"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 text-zinc-850 dark:text-zinc-200 focus:border-emerald-600 outline-hidden font-mono font-bold"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-zinc-500 block">Current Payout</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 100000"
                    value={currentAmount}
                    onChange={(e) => setCurrentAmount(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 text-zinc-850 dark:text-zinc-200 focus:border-emerald-600 outline-hidden font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-zinc-500 block">Goal Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 text-zinc-850 dark:text-zinc-200 focus:border-emerald-600 outline-hidden font-medium"
                  required
                >
                  <option value="portfolio_value">Portfolio Net Value</option>
                  <option value="monthly_dividend">Monthly Halal Dividends</option>
                  <option value="emergency_fund">Emergency Liquid Reserve</option>
                  <option value="retirement">Retirement Wealth Build</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-zinc-500 block">Target Completion Date</label>
                <input 
                  type="date" 
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-950 text-zinc-850 dark:text-zinc-200 focus:border-emerald-600 outline-hidden"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" /> Formulate Milestone
              </button>
            </form>
          </div>

          {/* AI Advisor Note */}
          <div className="p-5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl space-y-2">
            <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase block">
              💡 PORTFOLIO GROWTH AUTOMATOR
            </span>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              In Phase 3, Amanah AI will integrate smart portfolio rebalancing bots to auto-suggest asset additions based on your milestone target gaps.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
