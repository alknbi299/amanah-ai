/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { RiskPreference } from '../types';
import { 
  Sun, Moon, Bell, DollarSign, Shield, Sparkles, Check, 
  Layers, Sliders, Cpu, Save 
} from 'lucide-react';

export default function SettingsView() {
  const { settings, updateSettings } = usePortfolioStore();

  const riskOptions: RiskPreference[] = ['Conservative', 'Moderate', 'Aggressive', 'Ethical-Growth'];

  return (
    <div className="space-y-6 pb-16 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-zinc-950 dark:text-white">
          System Preferences
        </h1>
        <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400">
          Configure Shariah screening boundaries, currency parameters, and visual themes
        </p>
      </div>

      {/* Grid containing options */}
      <div className="space-y-6">
        {/* Core Settings Card */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl shadow-xs space-y-6">
          <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display border-b border-zinc-100 dark:border-zinc-850 pb-3 flex items-center gap-2">
            <Sliders className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
            Display & Currency Setup
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Theme Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                Visual Theme
              </label>
              <div className="grid grid-cols-3 gap-2 bg-zinc-100/60 dark:bg-zinc-850/40 p-1 rounded-xl border border-zinc-200/50 dark:border-zinc-800/40">
                <button
                  onClick={() => updateSettings({ theme: 'light' })}
                  className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    settings.theme === 'light'
                      ? 'bg-white dark:bg-zinc-900 shadow-xs text-zinc-950 dark:text-white border border-zinc-200/50 dark:border-zinc-800'
                      : 'text-zinc-550 dark:text-zinc-400 hover:text-zinc-900'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  Light
                </button>
                <button
                  onClick={() => updateSettings({ theme: 'dark' })}
                  className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    settings.theme === 'dark'
                      ? 'bg-white dark:bg-zinc-900 shadow-xs text-zinc-950 dark:text-white border border-zinc-200/50 dark:border-zinc-800'
                      : 'text-zinc-550 dark:text-zinc-400 hover:text-zinc-900'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5 text-emerald-400" />
                  Dark
                </button>
                <button
                  onClick={() => updateSettings({ theme: 'system' })}
                  className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    settings.theme === 'system'
                      ? 'bg-white dark:bg-zinc-900 shadow-xs text-zinc-950 dark:text-white border border-zinc-200/50 dark:border-zinc-800'
                      : 'text-zinc-550 dark:text-zinc-400 hover:text-zinc-900'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
                  System
                </button>
              </div>
            </div>

            {/* Currency Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                Base Currency
              </label>
              <div className="grid grid-cols-2 gap-3 bg-zinc-100/60 dark:bg-zinc-850/40 p-1 rounded-xl border border-zinc-200/50 dark:border-zinc-800/40">
                <button
                  onClick={() => updateSettings({ currency: 'NGN' })}
                  className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    settings.currency === 'NGN'
                      ? 'bg-white dark:bg-zinc-900 shadow-xs text-zinc-950 dark:text-white border border-zinc-200/50'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  <span className="font-bold text-[13px] font-mono">₦</span>
                  Nigerian Naira
                </button>
                <button
                  onClick={() => updateSettings({ currency: 'USD' })}
                  className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    settings.currency === 'USD'
                      ? 'bg-white dark:bg-zinc-900 shadow-xs text-zinc-950 dark:text-white border border-zinc-200/50'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  <span className="font-bold text-[13px] font-mono">$</span>
                  US Dollar (Sim)
                </button>
              </div>
              <p className="text-[10px] text-zinc-400">
                Swapping currencies applies a simulated conversion rate (1 NGN = 0.00065 USD) dynamically.
              </p>
            </div>
          </div>
        </div>

        {/* Shariah Strictness Card */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl shadow-xs space-y-6">
          <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display border-b border-zinc-100 dark:border-zinc-850 pb-3 flex items-center gap-2">
            <Shield className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
            Shariah Auditing Framework Settings
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Risk Profile Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                Ethical Risk Preference
              </label>
              <select
                value={settings.riskPreference}
                onChange={(e) => updateSettings({ riskPreference: e.target.value as RiskPreference })}
                className="w-full p-2.5 text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
              >
                {riskOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                Risk allocation model used by the Investment Committee AI to compute purchase recommendation bounds.
              </p>
            </div>

            {/* Audit strictness level */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                Screening Strictness Level
              </label>
              <div className="grid grid-cols-2 gap-3 bg-zinc-100/60 dark:bg-zinc-850/40 p-1 rounded-xl border border-zinc-200/50 dark:border-zinc-800/40">
                <button
                  onClick={() => updateSettings({ halalStrictness: 'standard' })}
                  className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    settings.halalStrictness === 'standard'
                      ? 'bg-white dark:bg-zinc-900 shadow-xs text-zinc-950 dark:text-white border border-zinc-200/50'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  Standard (AAOIFI)
                </button>
                <button
                  onClick={() => updateSettings({ halalStrictness: 'strict' })}
                  className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    settings.halalStrictness === 'strict'
                      ? 'bg-white dark:bg-zinc-900 shadow-xs text-zinc-950 dark:text-white border border-zinc-200/50'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  Strict Purification
                </button>
              </div>
              <p className="text-[10px] text-zinc-400 mt-1">
                Strict Purification flags equities with any non-operating cash holding above 15% even if total debt ratios remain compliant.
              </p>
            </div>
          </div>

          <div className="border-t border-zinc-100 dark:border-zinc-850 pt-5 space-y-4">
            {/* Notification switch */}
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-zinc-900 dark:text-white block">
                  Automated Shariah Audit Notifications
                </span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block">
                  Alert me instantly when a stock in my portfolio experiences a leverage ratio warning or sector compliance status downgrade.
                </span>
              </div>
              <button
                onClick={() => updateSettings({ notificationsEnabled: !settings.notificationsEnabled })}
                className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                  settings.notificationsEnabled ? 'bg-emerald-600' : 'bg-zinc-200 dark:bg-zinc-700'
                }`}
              >
                <span className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  settings.notificationsEnabled ? 'translate-x-4.5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Rebalance Alert switch */}
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-zinc-900 dark:text-white block">
                  Auto-Rebalance Warnings
                </span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block">
                  Generate alerts when single stock sector allocation drifts beyond 40% of the aggregate portfolio valuation.
                </span>
              </div>
              <button
                onClick={() => updateSettings({ autoRebalanceAlerts: !settings.autoRebalanceAlerts })}
                className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                  settings.autoRebalanceAlerts ? 'bg-emerald-600' : 'bg-zinc-200 dark:bg-zinc-700'
                }`}
              >
                <span className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  settings.autoRebalanceAlerts ? 'translate-x-4.5' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        </div>

        {/* Future AI Configurations Placeholder (labelled "Coming Soon" as requested) */}
        <div className="p-6 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-150 dark:border-zinc-800/80 rounded-2xl relative overflow-hidden">
          <span className="absolute top-6 right-6 text-[9px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-md">
            Coming Soon
          </span>
          
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display border-b border-zinc-100 dark:border-zinc-850/80 pb-3 flex items-center gap-2">
              <Cpu className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
              Autonomous AI Settings & Parameters
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-zinc-400">
              <div className="space-y-1">
                <span className="font-semibold block text-zinc-500 dark:text-zinc-400">Committee Consensus Threshold</span>
                <p className="text-[11px]">
                  Requires a consensus ratio (e.g. 4 out of 5 sub-agent consensus) before sending an active buy alert.
                </p>
                <span className="inline-block text-[10px] font-mono mt-1 px-1.5 py-0.5 bg-zinc-200/50 dark:bg-zinc-800 rounded-md">
                  Default: 80% (4/5 agents)
                </span>
              </div>

              <div className="space-y-1">
                <span className="font-semibold block text-zinc-500 dark:text-zinc-400">Sovereign LLM Temperature Dial</span>
                <p className="text-[11px]">
                  Low temperatures result in strict traditional asset allocations. Higher temperatures trigger creative hedging opportunities.
                </p>
                <span className="inline-block text-[10px] font-mono mt-1 px-1.5 py-0.5 bg-zinc-200/50 dark:bg-zinc-800 rounded-md">
                  Default: 0.2 (Conservative)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
