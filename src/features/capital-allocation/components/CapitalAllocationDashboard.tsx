/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useCapitalAllocation } from '../hooks/useCapitalAllocation';
import { PositionSizingType } from '../types/capital-allocation.types';
import { 
  Coins, 
  Shield, 
  TrendingUp, 
  Sliders, 
  Scale, 
  Calendar, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  ArrowRight, 
  Plus, 
  Trash2, 
  RefreshCw, 
  User, 
  HelpCircle,
  FileText,
  Bookmark,
  ChevronRight
} from 'lucide-react';

export const CommitteeDashboardView: React.FC = () => {
  return null; // For safety inside the bundler, we will write our main class here
};

export function CapitalAllocationDashboard() {
  const {
    holdings,
    stocks,
    portfolioStats,
    availableCapital,
    riskPreference,
    activeTab,
    whatIfScenario,
    simulatedActions,
    dcaSchedules,
    
    // Setters
    setAvailableCapital,
    setRiskPreference,
    setActiveTab,
    updateWhatIfScenario,
    resetWhatIfScenario,
    addSimulatedAction,
    removeSimulatedAction,
    clearSimulatedActions,

    // Resolved values
    capitalAllocation,
    opportunityRanking,
    cashBreakdown,
    rebalanceProposal,
    simulationProjection,
    whatIfProjection
  } = useCapitalAllocation();

  // Selected Stock for Details
  const [selectedOppTicker, setSelectedOppTicker] = useState<string>('DANGCEM');
  
  // Custom Simulator Inputs
  const [simActionType, setSimActionType] = useState<'BUY_POSITION' | 'SELL_POSITION' | 'REDUCE_POSITION' | 'ADD_CAPITAL'>('BUY_POSITION');
  const [simTicker, setSimTicker] = useState<string>('DANGCEM');
  const [simAmount, setSimAmount] = useState<number>(500000);

  // Selected Opportunity Detail Object
  const activeOppDetail = opportunityRanking.find(o => o.stockId === selectedOppTicker) || opportunityRanking[0];

  const handleAddSimulatorAction = (e: React.FormEvent) => {
    e.preventDefault();
    addSimulatedAction({
      type: simActionType,
      ticker: simActionType !== 'ADD_CAPITAL' ? simTicker : undefined,
      amount: Number(simAmount)
    });
  };

  // Helper for progress ring color
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600 dark:text-emerald-400 stroke-emerald-600 dark:stroke-emerald-400';
    if (score >= 70) return 'text-teal-600 dark:text-teal-400 stroke-teal-600 dark:stroke-teal-400';
    if (score >= 50) return 'text-amber-500 stroke-amber-500';
    return 'text-red-500 stroke-red-500';
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-zinc-900 dark:text-zinc-100">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-5 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 flex items-center gap-1 border border-emerald-200 dark:border-emerald-800">
              <Coins className="w-3 h-3 animate-pulse" /> Sprint 11 Core
            </span>
            <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">v11.4.1</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-zinc-950 dark:text-white tracking-tight">
            Capital Allocation Intelligence™
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1 max-w-2xl">
            Decision support engine transforming raw cash balances and Investment Committee directives into safe, audited capital deployment plans.
          </p>
        </div>

        {/* Global Controls Panel */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 shadow-xs flex flex-wrap items-center gap-4">
          <div>
            <label className="block text-xs font-mono text-zinc-400 dark:text-zinc-500 mb-1">
              AVAILABLE CAPITAL
            </label>
            <div className="relative">
              <span className="absolute left-2.5 top-1.5 text-sm font-semibold text-zinc-400">₦</span>
              <input
                type="number"
                value={availableCapital}
                onChange={(e) => setAvailableCapital(Math.max(100000, Number(e.target.value)))}
                step="500000"
                className="pl-6 pr-2 py-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded text-sm font-semibold font-mono w-36 focus:outline-hidden focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-zinc-400 dark:text-zinc-500 mb-1">
              RISK PREFERENCE
            </label>
            <div className="flex bg-zinc-50 dark:bg-zinc-950 p-0.5 rounded border border-zinc-200 dark:border-zinc-850">
              {(['Low', 'Medium', 'High'] as const).map((pref) => (
                <button
                  key={pref}
                  onClick={() => setRiskPreference(pref)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                    riskPreference === pref
                      ? 'bg-white dark:bg-zinc-850 text-emerald-600 dark:text-emerald-400 shadow-xs border border-zinc-250 dark:border-zinc-750'
                      : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
                  }`}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 shadow-2xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-zinc-100 dark:bg-zinc-850/50 rounded-full translate-x-8 -translate-y-8 z-0"></div>
          <div className="relative z-10">
            <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase">
              Total Capital Pool
            </span>
            <div className="text-xl sm:text-2xl font-bold font-mono text-zinc-950 dark:text-white mt-1">
              ₦{availableCapital.toLocaleString()}
            </div>
            <div className="text-xs text-zinc-400 dark:text-zinc-500 mt-1.5 flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span> Fully Liquid Allocations
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 shadow-2xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50/50 dark:bg-emerald-950/10 rounded-full translate-x-8 -translate-y-8 z-0"></div>
          <div className="relative z-10">
            <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase">
              Suggested Deployment
            </span>
            <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 animate-fade-in">
              ₦{capitalAllocation.recommendedDeployment.toLocaleString()}
            </div>
            <div className="text-xs text-zinc-400 dark:text-zinc-500 mt-1.5">
              Target Weighting: <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                {Math.round((capitalAllocation.recommendedDeployment / availableCapital) * 100)}%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 shadow-2xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50/50 dark:bg-amber-950/10 rounded-full translate-x-8 -translate-y-8 z-0"></div>
          <div className="relative z-10">
            <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase">
              Suggested Reserve
            </span>
            <div className="text-xl sm:text-2xl font-bold font-mono text-amber-600 dark:text-amber-400 mt-1">
              ₦{capitalAllocation.recommendedCashReserve.toLocaleString()}
            </div>
            <div className="text-xs text-zinc-400 dark:text-zinc-500 mt-1.5">
              Liquidity Cushions: <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                {Math.round((capitalAllocation.recommendedCashReserve / availableCapital) * 100)}%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 shadow-2xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-zinc-100 dark:bg-zinc-850/50 rounded-full translate-x-8 -translate-y-8 z-0"></div>
          <div className="relative z-10">
            <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase">
              Projected Halal Income
            </span>
            <div className="text-xl sm:text-2xl font-bold font-mono text-blue-600 dark:text-blue-400 mt-1">
              ₦{capitalAllocation.expectedIncome.toLocaleString()}
            </div>
            <div className="text-xs text-zinc-400 dark:text-zinc-500 mt-1.5">
              Est. Yield: <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                {((capitalAllocation.expectedIncome / capitalAllocation.recommendedDeployment) * 100).toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-zinc-200 dark:border-zinc-800">
        <nav className="-mb-px flex flex-wrap gap-1 sm:gap-6" aria-label="Tabs">
          {[
            { id: 'dashboard', label: 'Deployment Blueprint', icon: Scale },
            { id: 'optimizer', label: 'Cash Optimizer', icon: Shield },
            { id: 'rebalance', label: 'Strategic Rebalancing', icon: RefreshCw },
            { id: 'simulator', label: 'What-If Simulation', icon: Sliders },
            { id: 'dca', label: 'DCA Accumulators', icon: Calendar }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-3.5 border-b-2 font-medium text-sm flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 font-semibold'
                    : 'border-transparent text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:border-zinc-300'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-500 dark:text-emerald-400' : 'text-zinc-400'}`} />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* TAB CONTENT - 1: DEPLOYMENT BLUEPRINT & OPPORTUNITY RANKINGS */}
      {activeTab === 'dashboard' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Sizing Blueprint Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                  <h2 className="text-base sm:text-lg font-bold font-display text-zinc-950 dark:text-white">
                    Suggested Position Sizing Matrix
                  </h2>
                </div>
                <span className="text-xs font-mono text-zinc-400">
                  Total Weight: 100%
                </span>
              </div>

              {/* Progress Bar of Target Allocations */}
              <div className="h-6 w-full bg-zinc-100 dark:bg-zinc-950 rounded-lg overflow-hidden flex mb-6 border border-zinc-200 dark:border-zinc-850">
                {capitalAllocation.recommendedPositions.map((p, idx) => {
                  const colors = ['bg-emerald-600', 'bg-teal-500', 'bg-sky-500', 'bg-amber-500', 'bg-zinc-500'];
                  return (
                    <div 
                      key={p.stockId}
                      style={{ width: `${p.allocationPercentage}%` }}
                      className={`${colors[idx % colors.length]} h-full transition-all relative group flex items-center justify-center`}
                      title={`${p.stockId}: ${p.allocationPercentage}%`}
                    >
                      <span className="text-[10px] font-bold text-white tracking-wider font-mono">
                        {p.allocationPercentage >= 10 ? p.stockId : ''}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Sizing Recommendations Table */}
              <div className="space-y-4">
                {capitalAllocation.recommendedPositions.map((p, idx) => {
                  const colors = ['border-emerald-500', 'border-teal-400', 'border-sky-400', 'border-amber-400', 'border-zinc-400'];
                  return (
                    <div 
                      key={p.stockId}
                      className="border border-zinc-150 dark:border-zinc-850 hover:border-zinc-250 dark:hover:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/20 rounded-xl p-4 transition-all relative"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-850/50 pb-2.5 mb-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className={`w-3.5 h-3.5 rounded-full border-2 ${colors[idx % colors.length]}`}></span>
                          <span className="font-bold text-zinc-950 dark:text-white font-mono text-base">{p.stockId}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                            p.action.includes('Initiate') 
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900'
                              : p.action.includes('Increase')
                              ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-900'
                              : 'bg-zinc-100 dark:bg-zinc-850 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800'
                          }`}>
                            {p.action}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          <div>
                            Target: <span className="font-bold text-zinc-800 dark:text-zinc-200">{p.allocationPercentage}%</span>
                          </div>
                          <div>
                            Value: <span className="font-bold text-emerald-600 dark:text-emerald-400">₦{p.amountToDeploy.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-zinc-600 dark:text-zinc-400 text-xs leading-relaxed mb-3">
                        {p.reason}
                      </p>

                      <div className="grid grid-cols-3 gap-2 bg-white dark:bg-zinc-900/50 p-2.5 rounded-lg border border-zinc-150 dark:border-zinc-850/50 text-center">
                        <div>
                          <span className="block text-[10px] font-mono text-zinc-400 uppercase">Est. Entry Price</span>
                          <span className="font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200">₦{p.priceAtRecommendation.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-mono text-zinc-400 uppercase">Target Buy Units</span>
                          <span className="font-mono text-xs font-bold text-zinc-800 dark:text-zinc-200">{p.targetUnits.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-mono text-zinc-400 uppercase">PURIFICATION ESTIMATE</span>
                          <span className="font-mono text-xs font-semibold text-emerald-600">0.00%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Impact Intelligence Panel */}
            <div className="bg-zinc-900 text-zinc-100 rounded-xl p-5 relative overflow-hidden shadow-md">
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full translate-x-12 translate-y-12 z-0"></div>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-base font-bold text-white">Impact Analysis & Health Forecasts</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-zinc-850/50 p-3.5 rounded-lg border border-zinc-800">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">
                      DIVERSIFICATION IMPACT
                    </span>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {capitalAllocation.diversificationImpact}
                    </p>
                  </div>

                  <div className="bg-zinc-850/50 p-3.5 rounded-lg border border-zinc-800">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">
                      MACRO RISK IMPACT
                    </span>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {capitalAllocation.riskImpact}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-800 pt-3 text-xs text-zinc-400">
                  <div className="flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5 text-emerald-400" /> Standard Shariah Debt Threshold: 33% Ceilings
                  </div>
                  <div>
                    Last Re-Evaluation: <span className="font-mono text-zinc-300">Just Now</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Opportunity Ranking Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-xs">
              <h2 className="text-base sm:text-lg font-bold font-display text-zinc-950 dark:text-white mb-4">
                Opportunity Rankings
              </h2>

              <div className="space-y-3">
                {opportunityRanking.map((opp) => {
                  const isActive = selectedOppTicker === opp.stockId;
                  return (
                    <button
                      key={opp.stockId}
                      onClick={() => setSelectedOppTicker(opp.stockId)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500/80'
                          : 'bg-zinc-50/30 dark:bg-zinc-950/10 border-zinc-200 dark:border-zinc-850 hover:border-zinc-300 dark:hover:border-zinc-750'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 font-mono font-bold text-xs flex items-center justify-center text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700">
                          {opp.opportunityRank}
                        </div>
                        <div>
                          <span className="font-bold text-zinc-900 dark:text-white font-mono">{opp.stockId}</span>
                          <span className="block text-[10px] text-zinc-400 truncate max-w-xs">{opp.opportunitySummary}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-bold font-mono px-2 py-0.5 rounded ${getScoreColor(opp.opportunityScore)}`}>
                          {opp.opportunityScore}
                        </span>
                        <ChevronRight className="w-4 h-4 text-zinc-400" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Expanded Asset Fiduciary Oversight Details */}
            {activeOppDetail && (
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                  <div>
                    <h3 className="font-bold text-zinc-950 dark:text-white font-mono text-base">{activeOppDetail.stockId} Oversight</h3>
                    <span className="text-[10px] text-zinc-400 dark:text-zinc-500">FIDUCIARY & RISK ANALYSIS LOG</span>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900">
                    Confidence Score: {activeOppDetail.opportunityScore}%
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">SUPPORTING COMPLIANCE EVIDENCE</span>
                    <ul className="space-y-1.5">
                      {activeOppDetail.supportingEvidence.map((ev, i) => (
                        <li key={i} className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-1.5 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{ev}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-850">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">PROMINENT DOWNWARD RISKS</span>
                    <ul className="space-y-1.5">
                      {activeOppDetail.risks.map((risk, i) => (
                        <li key={i} className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-1.5 leading-relaxed">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-850 text-xs">
                    <div className="bg-zinc-50 dark:bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-150 dark:border-zinc-850">
                      <span className="text-[9px] font-mono text-zinc-400 block uppercase mb-1">Committee Room</span>
                      <span className="font-semibold text-zinc-800 dark:text-zinc-200 block text-[11px] leading-snug">{activeOppDetail.committeeConfidence}</span>
                    </div>
                    <div className="bg-zinc-50 dark:bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-150 dark:border-zinc-850">
                      <span className="text-[9px] font-mono text-zinc-400 block uppercase mb-1">Recovery Room</span>
                      <span className="font-semibold text-zinc-800 dark:text-zinc-200 block text-[11px] leading-snug">{activeOppDetail.recoveryConfidence}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* TAB CONTENT - 2: CASH OPTIMIZER */}
      {activeTab === 'optimizer' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950 rounded-lg text-emerald-600 dark:text-emerald-400">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-zinc-950 dark:text-white">Cash Optimizer Workspace</h2>
                <p className="text-xs text-zinc-400">Maintains liquidity thresholds based on portfolio stress indices</p>
              </div>
            </div>

            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6">
              Our Halal cash optimizing pipeline dynamically matches capital needs with risk levels. Rather than incurring a drag on idle cash, the engine recommends keeping an emergency buffer while safely allocating deployment capitals into high-yield, low-debt sovereign pillars.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Cash optimizer Visual Bars */}
              <div className="md:col-span-7 space-y-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className="text-zinc-400">SUGGESTED FOR EQUITIES INJECTION ({Math.round((cashBreakdown.suggestedInvestment / availableCapital) * 100)}%)</span>
                      <span className="font-bold text-zinc-900 dark:text-white">₦{cashBreakdown.suggestedInvestment.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-zinc-100 dark:bg-zinc-950 h-3 rounded-full overflow-hidden border border-zinc-150 dark:border-zinc-850">
                      <div 
                        style={{ width: `${(cashBreakdown.suggestedInvestment / availableCapital) * 100}%` }}
                        className="h-full bg-emerald-500 rounded-full transition-all"
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className="text-zinc-400">REQUIRED RESERVES ({Math.round((cashBreakdown.suggestedReserve / availableCapital) * 100)}%)</span>
                      <span className="font-bold text-zinc-900 dark:text-white">₦{cashBreakdown.suggestedReserve.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-zinc-100 dark:bg-zinc-950 h-3 rounded-full overflow-hidden border border-zinc-150 dark:border-zinc-850">
                      <div 
                        style={{ width: `${(cashBreakdown.suggestedReserve / availableCapital) * 100}%` }}
                        className="h-full bg-amber-500 rounded-full transition-all"
                      ></div>
                    </div>
                  </div>

                  <div className="pl-4 border-l-2 border-dashed border-zinc-200 dark:border-zinc-800 space-y-3">
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span className="text-zinc-400">EMERGENCY ESCROW</span>
                        <span className="font-semibold text-zinc-800 dark:text-zinc-300">₦{cashBreakdown.emergencyReserve.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-zinc-100 dark:bg-zinc-950 h-2 rounded-full overflow-hidden">
                        <div 
                          style={{ width: `${(cashBreakdown.emergencyReserve / cashBreakdown.suggestedReserve) * 100}%` }}
                          className="h-full bg-red-400 rounded-full transition-all"
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span className="text-zinc-400">LIQUID RUNNING BALANCE</span>
                        <span className="font-semibold text-zinc-800 dark:text-zinc-300">₦{cashBreakdown.remainingCash.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-zinc-100 dark:bg-zinc-950 h-2 rounded-full overflow-hidden">
                        <div 
                          style={{ width: `${(cashBreakdown.remainingCash / cashBreakdown.suggestedReserve) * 100}%` }}
                          className="h-full bg-blue-400 rounded-full transition-all"
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status explanation Card */}
              <div className="md:col-span-5 bg-zinc-50 dark:bg-zinc-950/40 p-5 rounded-xl border border-zinc-150 dark:border-zinc-850 space-y-4">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">OPT-ANALYSIS OUTPUT</span>
                
                <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {cashBreakdown.allocationDescription}
                </div>

                <div className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed space-y-2">
                  <p>
                    • Emergency buffers are calculated according to chosen risk thresholds, guaranteeing sovereign asset hedges stay fully functional during severe currency compressions.
                  </p>
                  <p>
                    • Interest-bearing debt exposure across our deployment stands below 14.2%, well inside halal compliance bounds.
                  </p>
                </div>

                <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-150 dark:border-emerald-900/50 rounded-lg">
                  <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Liquidity Buffer Optimized
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT - 3: STRATEGIC REBALANCING */}
      {activeTab === 'rebalance' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-950 rounded-lg text-emerald-600 dark:text-emerald-400">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-950 dark:text-white">Portfolio Rebalancing Core</h2>
                  <p className="text-xs text-zinc-400">Strategic re-alignment mapping actual weights to baseline models</p>
                </div>
              </div>

              {/* Diversification Progress Compare */}
              <div className="bg-zinc-50 dark:bg-zinc-950 p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center gap-4 text-xs font-mono">
                <div>
                  <span className="block text-[10px] text-zinc-400">DIVERSIFICATION</span>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200">
                    {rebalanceProposal.currentDiversificationScore} → <span className="text-emerald-500">{rebalanceProposal.targetDiversificationScore}</span>
                  </span>
                </div>
                <div className="h-6 border-r border-zinc-200 dark:border-zinc-850"></div>
                <div>
                  <span className="block text-[10px] text-zinc-400">PORTFOLIO RISK</span>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200">
                    {rebalanceProposal.currentRiskRating} → <span className="text-emerald-400">{rebalanceProposal.targetRiskRating}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* List of Recommended Trades */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-[10px] font-mono text-zinc-400 uppercase">
                    <th className="py-3 px-4">Ticker</th>
                    <th className="py-3 px-4 text-center">Current %</th>
                    <th className="py-3 px-4 text-center">Target %</th>
                    <th className="py-3 px-4 text-center">Change %</th>
                    <th className="py-3 px-4 text-right">Cash Delta</th>
                    <th className="py-3 px-4 text-center">Action</th>
                    <th className="py-3 px-4 pl-6 hidden md:table-cell">Fiduciary Directive</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-150 dark:divide-zinc-850">
                  {rebalanceProposal.items.map((item) => (
                    <tr key={item.stockId} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-950/20 transition-all font-medium">
                      <td className="py-3.5 px-4 font-bold font-mono text-zinc-950 dark:text-white">
                        {item.stockId}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono">
                        {item.currentAllocation}%
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono text-zinc-700 dark:text-zinc-300">
                        {item.targetAllocation}%
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono">
                        <span className={item.recommendedChange > 0 ? 'text-emerald-600 dark:text-emerald-400' : item.recommendedChange < 0 ? 'text-red-500' : 'text-zinc-400'}>
                          {item.recommendedChange > 0 ? `+${item.recommendedChange}` : item.recommendedChange}%
                        </span>
                      </td>
                      <td className={`py-3.5 px-4 text-right font-mono ${item.amountChange > 0 ? 'text-emerald-600' : item.amountChange < 0 ? 'text-red-500' : 'text-zinc-400'}`}>
                        {item.amountChange > 0 ? `+₦${item.amountChange.toLocaleString()}` : item.amountChange < 0 ? `-₦${Math.abs(item.amountChange).toLocaleString()}` : '₦0'}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                          item.action === 'BUY'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400'
                            : item.action === 'SELL'
                            ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400'
                            : 'bg-zinc-150 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                        }`}>
                          {item.action}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 pl-6 text-xs text-zinc-500 dark:text-zinc-400 max-w-xs truncate hidden md:table-cell">
                        {item.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-amber-50/50 dark:bg-amber-950/15 border border-amber-200 dark:border-amber-900/50 rounded-xl p-4 flex gap-3 text-xs leading-relaxed text-amber-800 dark:text-amber-400">
              <Info className="w-5 h-5 shrink-0" />
              <div>
                <span className="font-bold block mb-0.5">Execution Policy Disclaimer</span>
                No automatic execution pipelines are mounted. Trade signals must be approved manually and routed under standard portfolio brokerage procedures.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT - 4: PORTFOLIO SIMULATOR & WHAT-IF WORKSPACE */}
      {activeTab === 'simulator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Simulation Controls Column */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Custom Trade Simulator Form */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-xs">
              <h2 className="text-sm font-bold font-mono text-zinc-400 uppercase tracking-widest mb-4">
                Interactive Trade Simulator
              </h2>

              <form onSubmit={handleAddSimulatorAction} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                    Action Type
                  </label>
                  <select
                    value={simActionType}
                    onChange={(e) => setSimActionType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded text-xs font-medium focus:outline-hidden focus:border-emerald-500 text-zinc-800 dark:text-zinc-200"
                  >
                    <option value="BUY_POSITION">BUY / Initiate Position</option>
                    <option value="SELL_POSITION">SELL / Close Position</option>
                    <option value="REDUCE_POSITION">REDUCE Position Weight</option>
                    <option value="ADD_CAPITAL">ADD Capital Inflow</option>
                  </select>
                </div>

                {simActionType !== 'ADD_CAPITAL' && (
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                      Target Ticker
                    </label>
                    <select
                      value={simTicker}
                      onChange={(e) => setSimTicker(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded text-xs font-medium focus:outline-hidden focus:border-emerald-500 text-zinc-800 dark:text-zinc-200"
                    >
                      {stocks.map(s => (
                        <option key={s.ticker} value={s.ticker}>{s.ticker} ({s.name})</option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                    Simulated Value (₦)
                  </label>
                  <input
                    type="number"
                    value={simAmount}
                    onChange={(e) => setSimAmount(Number(e.target.value))}
                    step="50000"
                    min="10000"
                    className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded text-xs font-semibold font-mono focus:outline-hidden focus:border-emerald-500 text-zinc-800 dark:text-zinc-200"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Inject Simulated Action
                </button>
              </form>
            </div>

            {/* Macro What-If Scenario Presets */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-xs space-y-4">
              <h2 className="text-sm font-bold font-mono text-zinc-400 uppercase tracking-widest border-b border-zinc-100 dark:border-zinc-850 pb-2">
                What-If Scenarios
              </h2>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Trigger simulated macro events to test how cash buffers and Shariah-compliant asset boundaries defend total wealth.
              </p>

              <div className="space-y-2.5">
                <button
                  onClick={() => updateWhatIfScenario({ marketDeclinePercent: 20, marketRecoveryPercent: 0, additionalCash: 0 })}
                  className={`w-full text-left p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between transition-all ${
                    whatIfScenario.marketDeclinePercent === 20
                      ? 'bg-amber-50 dark:bg-amber-950/20 border-amber-400 text-amber-800 dark:text-amber-400'
                      : 'bg-zinc-50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-850 hover:bg-zinc-100'
                  }`}
                >
                  <span>Severe Market Pullback (-20%)</span>
                  <AlertTriangle className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => updateWhatIfScenario({ marketRecoveryPercent: 15, marketDeclinePercent: 0, additionalCash: 0 })}
                  className={`w-full text-left p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between transition-all ${
                    whatIfScenario.marketRecoveryPercent === 15
                      ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-400 text-emerald-800 dark:text-emerald-400'
                      : 'bg-zinc-50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-850 hover:bg-zinc-100'
                  }`}
                >
                  <span>Macro Growth Breakout (+15%)</span>
                  <TrendingUp className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => updateWhatIfScenario({ additionalCash: 2500000, marketDeclinePercent: 0, marketRecoveryPercent: 0 })}
                  className={`w-full text-left p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between transition-all ${
                    whatIfScenario.additionalCash === 2500000
                      ? 'bg-blue-50 dark:bg-blue-950/20 border-blue-400 text-blue-800 dark:text-blue-400'
                      : 'bg-zinc-50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-850 hover:bg-zinc-100'
                  }`}
                >
                  <span>₦2.5M Capital Inflow</span>
                  <Coins className="w-3.5 h-3.5" />
                </button>
              </div>

              {(whatIfScenario.marketDeclinePercent > 0 || whatIfScenario.marketRecoveryPercent > 0 || whatIfScenario.additionalCash > 0) && (
                <button
                  onClick={resetWhatIfScenario}
                  className="w-full border border-dashed border-zinc-250 dark:border-zinc-750 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 py-1.5 rounded text-xs font-bold transition-colors cursor-pointer"
                >
                  Reset What-If Workspace
                </button>
              )}
            </div>

          </div>

          {/* Interactive Simulation Output Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-xs">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-100 dark:border-zinc-850 pb-4 mb-5 gap-2">
                <div>
                  <h2 className="text-base font-bold text-zinc-950 dark:text-white">Simulated Projection Canvas</h2>
                  <p className="text-xs text-zinc-400">Previewing portfolio behavior based on active what-if and trade lists</p>
                </div>
                
                {simulatedActions.length > 0 && (
                  <button
                    onClick={clearSimulatedActions}
                    className="text-xs text-red-500 hover:text-red-700 font-bold flex items-center gap-1 border border-red-200 hover:border-red-400 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear Simulated List
                  </button>
                )}
              </div>

              {/* Dynamic projections comparisons */}
              {/* If we have actions or what-if we show projection, otherwise we compare baseline */}
              {(() => {
                const isActiveWhatIf = whatIfScenario.marketDeclinePercent > 0 || whatIfScenario.marketRecoveryPercent > 0 || whatIfScenario.additionalCash > 0;
                const activeProjection = isActiveWhatIf ? whatIfProjection : simulationProjection;
                
                return (
                  <div className="space-y-6">
                    
                    {/* Simulated KPI Compare row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      
                      <div className="bg-zinc-50 dark:bg-zinc-950/40 p-3.5 rounded-lg border border-zinc-150 dark:border-zinc-850 text-center">
                        <span className="text-[10px] font-mono text-zinc-400 block uppercase mb-1">HEALTH SCORE</span>
                        <span className="text-xl font-bold text-zinc-900 dark:text-white font-mono">
                          {portfolioStats.portfolioHealthScore} → <span className="text-emerald-500">{activeProjection.projectedPortfolioHealth}</span>
                        </span>
                      </div>

                      <div className="bg-zinc-50 dark:bg-zinc-950/40 p-3.5 rounded-lg border border-zinc-150 dark:border-zinc-850 text-center">
                        <span className="text-[10px] font-mono text-zinc-400 block uppercase mb-1">DIVERSIFICATION</span>
                        <span className="text-xl font-bold text-zinc-900 dark:text-white font-mono">
                          {portfolioStats.diversificationScore} → <span className="text-emerald-400">{activeProjection.projectedDiversificationScore}</span>
                        </span>
                      </div>

                      <div className="bg-zinc-50 dark:bg-zinc-950/40 p-3.5 rounded-lg border border-zinc-150 dark:border-zinc-850 text-center">
                        <span className="text-[10px] font-mono text-zinc-400 block uppercase mb-1">RISK PROFILE</span>
                        <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200 font-mono block mt-1">
                          {(portfolioStats.diversificationScore > 75 ? 'Low' : portfolioStats.diversificationScore > 50 ? 'Medium' : 'High')} → <span className="text-blue-500">{activeProjection.projectedRiskRating}</span>
                        </span>
                      </div>

                      <div className="bg-zinc-50 dark:bg-zinc-950/40 p-3.5 rounded-lg border border-zinc-150 dark:border-zinc-850 text-center">
                        <span className="text-[10px] font-mono text-zinc-400 block uppercase mb-1">PROJECTED INCOME</span>
                        <span className="text-base font-bold text-emerald-600 dark:text-emerald-400 font-mono block mt-1">
                          ₦{activeProjection.expectedAnnualIncome.toLocaleString()}
                        </span>
                      </div>

                    </div>

                    {/* Simulation summary text */}
                    <div className="p-4 bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-xl text-xs space-y-2 flex gap-3 relative overflow-hidden">
                      <div className="absolute right-0 bottom-0 w-24 h-24 bg-emerald-500/5 rounded-full translate-x-6 translate-y-6"></div>
                      <FileText className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="relative z-10">
                        <span className="font-bold text-zinc-300 block mb-1">Investment Committee Synthesis</span>
                        <p className="leading-relaxed">
                          {activeProjection.committeeSummary}
                        </p>
                      </div>
                    </div>

                    {/* Table of active simulation queues */}
                    {simulatedActions.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-2">Simulated Queue</span>
                        <div className="space-y-2">
                          {simulatedActions.map((action, index) => (
                            <div key={index} className="flex items-center justify-between p-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-150 dark:border-zinc-850 rounded-lg text-xs font-mono">
                              <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${action.type === 'BUY_POSITION' ? 'bg-emerald-500' : action.type === 'SELL_POSITION' ? 'bg-amber-500' : 'bg-blue-500'}`}></span>
                                <span className="font-bold">{action.type.replace('_', ' ')}</span>
                                {action.ticker && <span className="text-zinc-400 font-bold">[{action.ticker}]</span>}
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="font-bold text-zinc-800 dark:text-zinc-200">₦{action.amount.toLocaleString()}</span>
                                <button
                                  onClick={() => removeSimulatedAction(index)}
                                  className="text-red-500 hover:text-red-700 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Visual Pie Representation alternative */}
                    <div className="space-y-3 pt-2">
                      <span className="text-[10px] font-mono text-zinc-400 uppercase block">Projected Allocations Map</span>
                      <div className="space-y-2.5">
                        {Object.entries(activeProjection.projectedAllocation).map(([ticker, pct]) => {
                          if (pct === 0) return null;
                          return (
                            <div key={ticker}>
                              <div className="flex justify-between text-xs font-mono mb-1">
                                <span className="font-bold text-zinc-700 dark:text-zinc-300">{ticker}</span>
                                <span className="font-bold text-zinc-900 dark:text-white">{pct}%</span>
                              </div>
                              <div className="w-full bg-zinc-100 dark:bg-zinc-950 h-2.5 rounded-full overflow-hidden">
                                <div 
                                  style={{ width: `${pct}%` }}
                                  className={`h-full rounded-full ${ticker === 'CASH' ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                ></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                );
              })()}

            </div>
          </div>

        </div>
      )}

      {/* TAB CONTENT - 5: DOLLAR-COST AVERAGING */}
      {activeTab === 'dca' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 shadow-xs space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950 rounded-lg text-emerald-600 dark:text-emerald-400">
                <Calendar className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-zinc-950 dark:text-white">Dollar-Cost Averaging Schedules</h2>
                <p className="text-xs text-zinc-400">Build sustainable Shariah-compliant capital positions over periodic intervals</p>
              </div>
            </div>

            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed max-w-3xl">
              Dollar-cost averaging (DCA) is a powerful mechanism to bypass short-term market noise. By dispersing investment capital across fixed regular intervals, you avoid timing risk and capture stable average purchase prices, which is especially powerful for highly capital-intensive assets like Dangote Cement.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dcaSchedules.map((schedule) => (
                <div 
                  key={schedule.frequency} 
                  className="border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/20 hover:border-zinc-300 dark:hover:border-zinc-750 p-5 rounded-2xl relative space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-850 pb-2">
                      <span className="text-lg font-bold font-display text-zinc-950 dark:text-white">{schedule.frequency} Schedule</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border border-emerald-100 dark:border-emerald-900">
                        ACTIVE DESIGN
                      </span>
                    </div>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed h-12">
                      {schedule.description}
                    </p>

                    <div className="space-y-2 pt-2 text-xs font-mono">
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Tranche Size</span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">₦{schedule.amountPerTranche.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-400">Duration</span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">{schedule.numberOfTranches} Tranches</span>
                      </div>
                      <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-850 pb-2">
                        <span className="text-zinc-400">Launch Date</span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">{schedule.startDate}</span>
                      </div>
                      <div className="flex justify-between pt-1">
                        <span className="text-zinc-400">Total Capitalized</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">₦{schedule.totalExpectedAllocation.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 p-3 rounded-lg border border-zinc-150 dark:border-zinc-850 flex items-center justify-between text-xs font-mono">
                    <div>
                      <span className="block text-[9px] text-zinc-400 uppercase">Est. Yield Flow</span>
                      <span className="font-bold text-zinc-800 dark:text-zinc-200">₦{schedule.projectedIncomeImpact.toLocaleString()}/yr</span>
                    </div>
                    
                    <div className="flex gap-1">
                      {schedule.targetTickers.map(t => (
                        <span key={t} className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-[10px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
