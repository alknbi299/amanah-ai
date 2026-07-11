/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Shield, Scale, Landmark, Heart, Eye, Sparkles, BookOpen, 
  Map, CheckCircle, HelpCircle, FileText, AlertTriangle 
} from 'lucide-react';

export default function AboutView() {
  return (
    <div className="space-y-8 pb-16">
      {/* Hero Section */}
      <div className="text-center py-10 px-6 bg-linear-to-b from-emerald-50/40 via-white to-transparent dark:from-emerald-950/10 dark:via-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/60 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-400 font-medium text-xs border border-emerald-200/50 dark:border-emerald-900/30 font-display">
          🌿 Ethical Investment Mission
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold font-display text-zinc-950 dark:text-white tracking-tight">
          Amanah AI Operating System
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Pioneering the future of Shariah-compliant equity intelligence. Amanah AI is built to help Muslim investors analyze, purify, and grow their wealth securely on the Nigerian Exchange (NGX).
        </p>
      </div>

      {/* Grid: Mission and Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-250/50 dark:border-zinc-800 rounded-2xl shadow-xs space-y-4">
          <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl w-fit">
            <Heart className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-zinc-950 dark:text-white font-display">
            Our Noble Mission
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            To empower Muslims with the technological tools and rigorous financial data necessary to build generational wealth through Shariah-compliant equities. We believe investment is not merely a tool for speculation, but an active instrument for social advancement, shared prosperity, and community empowerment under fair, non-usurious Islamic principles.
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-250/50 dark:border-zinc-800 rounded-2xl shadow-xs space-y-4">
          <div className="p-2.5 bg-amber-50 dark:bg-zinc-800 text-amber-600 dark:text-amber-400 rounded-xl w-fit">
            <Eye className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-zinc-950 dark:text-white font-display">
            Our Long-term Vision
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            To build the premier wealth operating system for ethical investing in Africa. By combining high-speed corporate scrapers, multi-agent AI investment committees, and automated Shariah ratio screening, we aim to bridge the gap between financial prosperity and religious commitment.
          </p>
        </div>
      </div>

      {/* Shariah Screening Principles Section */}
      <div className="p-6 md:p-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xs space-y-6">
        <div>
          <h2 className="text-lg font-bold font-display text-zinc-950 dark:text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            Rigorous Shariah Screening Ratios
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Our algorithmic screening standards fully adapt guidelines prescribed by the Accounting and Auditing Organization for Islamic Financial Institutions (AAOIFI)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Rule 1: Business Filter */}
          <div className="p-5 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-100 dark:border-zinc-800/80 rounded-xl space-y-3">
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">01 / BUSINESS ACTIVITY SCREEN</div>
            <h4 className="font-semibold text-zinc-950 dark:text-white text-xs">Core Business Sufficiency</h4>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Companies must not engage in prohibited Shariah sectors, including conventional finance & interest-bearing services (Riba), pork processing, alcohol, conventional music & adult entertainment, gambling, tobacco, or defense hardware.
            </p>
          </div>

          {/* Rule 2: Debt Filter */}
          <div className="p-5 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-100 dark:border-zinc-800/80 rounded-xl space-y-3">
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">02 / DEBT LEVERAGE SCREEN</div>
            <h4 className="font-semibold text-zinc-950 dark:text-white text-xs">Interest Leverage Threshold (&lt; 33%)</h4>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              The total interest-bearing debt of a company must not exceed **33%** of its market capitalization (or 12-month average total assets). Excessive debt leverage violates the Islamic emphasis on equity-backed enterprise rather than debt-backed interest extraction.
            </p>
          </div>

          {/* Rule 3: Cash & Rev Filter */}
          <div className="p-5 bg-zinc-50 dark:bg-zinc-850/30 border border-zinc-100 dark:border-zinc-800/80 rounded-xl space-y-3">
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">03 / CASH & LIQUIDITY SCREEN</div>
            <h4 className="font-semibold text-zinc-950 dark:text-white text-xs">Non-Permissible Earnings & Liquidity</h4>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              1. **Cash & Receivables** must not exceed **33%** of total assets.
              2. **Interest Income** must remain strictly below **5%** of gross revenues, and any minor interest earned MUST be purged via dedicated charity purification.
            </p>
          </div>
        </div>

        {/* Purification details */}
        <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-start gap-3 text-xs text-amber-900 dark:text-amber-400">
          <BookOpen className="w-5 h-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="space-y-1">
            <span className="font-bold">Understanding Dividend Purification</span>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              When a company is deemed permissible (Halal) but derives a tiny fraction (e.g., 1.5%) of its earnings from interest accounts, a corresponding percentage of its dividend distributions must be "purified." Investors compute this purification amount and donate it to a charitable cause without expecting spiritual rewards, effectively purging interest (Riba) from their net wealth.
            </p>
          </div>
        </div>
      </div>

      {/* Timeline Roadmap Section */}
      <div className="p-6 md:p-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xs space-y-6">
        <div>
          <h2 className="text-lg font-bold font-display text-zinc-950 dark:text-white flex items-center gap-2">
            <Map className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            Engineering & Roadmap Timeline
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            How we transition Amanah AI from a robust architecture sandbox to a real-time sovereign wealth operating system
          </p>
        </div>

        <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-4 pl-6 space-y-8 text-xs">
          {/* Phase 1 */}
          <div className="relative">
            <span className="absolute -left-[31px] top-1.5 flex items-center justify-center w-4.5 h-4.5 rounded-full bg-emerald-600 border-4 border-white dark:border-zinc-900" />
            <div className="space-y-1">
              <span className="inline-flex items-center px-2 py-0.5 text-[9px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 rounded-md">
                Phase 1: Architecture Sandbox (Current)
              </span>
              <h4 className="font-semibold text-zinc-950 dark:text-white">Foundation, Reusable Components & Structuring</h4>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Establish robust, strongly-typed state managers, responsive layout shells, premium design configurations, and mock NGX portfolios. No external API endpoints or database connections enabled yet to ensure lightweight foundation stability.
              </p>
            </div>
          </div>

          {/* Phase 2 */}
          <div className="relative">
            <span className="absolute -left-[31px] top-1.5 flex items-center justify-center w-4.5 h-4.5 rounded-full bg-zinc-350 dark:bg-zinc-700 border-4 border-white dark:border-zinc-900" />
            <div className="space-y-1">
              <span className="inline-flex items-center px-2 py-0.5 text-[9px] font-bold bg-zinc-100 text-zinc-500 rounded-md">
                Phase 2: Live Ingress
              </span>
              <h4 className="font-semibold text-zinc-950 dark:text-white">Financial Scraping & Real-time Feeds</h4>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Connect secure server-side cron jobs to scrape daily NGX price sheets and corporate regulatory quarterly reports, updating Shariah financial ratio audits dynamically.
              </p>
            </div>
          </div>

          {/* Phase 3 */}
          <div className="relative">
            <span className="absolute -left-[31px] top-1.5 flex items-center justify-center w-4.5 h-4.5 rounded-full bg-zinc-350 dark:bg-zinc-700 border-4 border-white dark:border-zinc-900" />
            <div className="space-y-1">
              <span className="inline-flex items-center px-2 py-0.5 text-[9px] font-bold bg-zinc-100 text-zinc-500 rounded-md">
                Phase 3: AI Intelligence
              </span>
              <h4 className="font-semibold text-zinc-950 dark:text-white">Investment Committee & Recovery Horizon ML</h4>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Integrate Google Gemini models on the server. Activate the multi-agent Investment Committee (debating risk positions) and launch the Recovery Intelligence models to predict stock price support levels and cost-averaging windows.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimers */}
      <div className="p-5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-start gap-3.5 text-xs text-zinc-500">
        <AlertTriangle className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <span className="font-bold text-zinc-950 dark:text-zinc-200">Regulatory & Financial Disclaimer</span>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Amanah AI is an analytical technology platform designed to facilitate automated Shariah compliance calculations. We do not operate as registered investment advisers, broker-dealers, or portfolio trustees in Nigeria or any other jurisdiction. All compliance tags and mock valuations represent data simulations for educational and engineering layout purposes. Users must perform their own Shariah research or consult certified Islamic financial advisers before executing trades on the Nigerian Exchange (NGX).
          </p>
        </div>
      </div>
    </div>
  );
}
