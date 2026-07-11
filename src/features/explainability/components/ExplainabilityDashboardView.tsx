/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useExplainabilityStore } from '../store/explainability.store';
import { usePortfolioStore } from '../../../store/portfolioStore';
import { explanationService } from '../services/explanation.service';
import { ExplanationPanel } from './ExplanationPanel';
import { ThesisViewer } from './ThesisViewer';
import { EvidenceExplorer } from './EvidenceExplorer';
import { WhatChangedComparison } from './WhatChangedComparison';
import { CounterargumentCard } from './CounterargumentCard';
import { ReasoningTimeline } from './ReasoningTimeline';
import { Compass, BookOpen, FileText, CheckCircle2, Award, ArrowUpRight, Shield, Activity, RefreshCcw, Sparkles } from 'lucide-react';

export const ExplainabilityDashboardView: React.FC = () => {
  const { 
    selectedStockId, 
    setSelectedStockId, 
    activeExplanationType, 
    setActiveExplanationType,
    viewMode,
    setViewMode
  } = useExplainabilityStore();

  const { setView } = usePortfolioStore();

  // Resolve active holding
  const holdingList = ['DANGCEM', 'MTNN', 'JAIZBANK'];

  // Resolve explanation object
  const explanation = 
    activeExplanationType === 'Portfolio Explanation'
      ? explanationService.getExplanation('Portfolio Explanation', 'PORTFOLIO')
      : activeExplanationType === 'Shariah Explanation'
      ? explanationService.getShariahExplanation(selectedStockId)
      : explanationService.getExplanation(activeExplanationType, selectedStockId);

  // Resolve thesis
  const thesisData = explanationService.getHoldingTheses(selectedStockId);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Top Banner Navigation Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-zinc-950 border border-zinc-800 p-6 rounded-3xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 font-mono">
              Sprint 8 Operating Mode
            </span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-100 font-sans">
            Explainability Engine™ Core
          </h2>
          <p className="text-xs text-zinc-400 leading-normal font-sans">
            Amanah AI's continuous, transparent auditing panel explaining every active market intelligence signal, recovery vector, and holding compliance trace.
          </p>
        </div>

        <button 
          onClick={() => setView('dashboard')}
          className="text-[10px] bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 font-bold font-mono uppercase px-4 py-2.5 rounded-xl transition-colors flex items-center gap-1.5 self-stretch sm:self-auto justify-center"
        >
          <span>Return to Dashboard</span>
          <ArrowUpRight className="w-4 h-4 text-zinc-400" />
        </button>
      </div>

      {/* Selector controls: Entity Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Left Side: Stock/Portfolio Target */}
        <div className="md:col-span-5 flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest shrink-0">
            Target Unit:
          </span>
          <div className="flex gap-1.5 flex-wrap">
            <button
              onClick={() => {
                setActiveExplanationType('Portfolio Explanation');
              }}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all border ${
                activeExplanationType === 'Portfolio Explanation'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
              }`}
            >
              PORTFOLIO INDEX
            </button>
            {holdingList.map((ticker) => (
              <button
                key={ticker}
                onClick={() => {
                  setSelectedStockId(ticker);
                  if (activeExplanationType === 'Portfolio Explanation') {
                    setActiveExplanationType('Recovery Explanation');
                  }
                }}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all border ${
                  selectedStockId === ticker && activeExplanationType !== 'Portfolio Explanation'
                    ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                }`}
              >
                {ticker}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Tab Switcher for Active Explanation Types */}
        <div className="md:col-span-7 flex justify-end items-center gap-2">
          <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest shrink-0 hidden lg:inline">
            Screening Dimension:
          </span>
          <div className="grid grid-cols-3 gap-1 bg-zinc-950 p-1 border border-zinc-850 rounded-xl w-full md:w-auto">
            <button
              onClick={() => setActiveExplanationType('Recovery Explanation')}
              disabled={activeExplanationType === 'Portfolio Explanation'}
              className={`py-1.5 px-3 rounded-lg text-[9px] font-bold font-mono uppercase tracking-wider transition-all ${
                activeExplanationType === 'Recovery Explanation'
                  ? 'bg-zinc-900 text-zinc-200 border border-zinc-800'
                  : 'text-zinc-500 hover:text-zinc-300 disabled:opacity-30'
              }`}
            >
              Recovery Trace
            </button>
            <button
              onClick={() => setActiveExplanationType('Holding Explanation')}
              disabled={activeExplanationType === 'Portfolio Explanation'}
              className={`py-1.5 px-3 rounded-lg text-[9px] font-bold font-mono uppercase tracking-wider transition-all ${
                activeExplanationType === 'Holding Explanation'
                  ? 'bg-zinc-900 text-zinc-200 border border-zinc-800'
                  : 'text-zinc-500 hover:text-zinc-300 disabled:opacity-30'
              }`}
            >
              Core Thesis
            </button>
            <button
              onClick={() => setActiveExplanationType('Shariah Explanation')}
              disabled={activeExplanationType === 'Portfolio Explanation'}
              className={`py-1.5 px-3 rounded-lg text-[9px] font-bold font-mono uppercase tracking-wider transition-all ${
                activeExplanationType === 'Shariah Explanation'
                  ? 'bg-zinc-900 text-zinc-200 border border-zinc-800'
                  : 'text-zinc-500 hover:text-zinc-300 disabled:opacity-30'
              }`}
            >
              Shariah Screen
            </button>
          </div>
        </div>
      </div>

      {/* Main explanation content display */}
      {explanation ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Left panel - Explanation detailed overview and Counterarguments */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Component 1: Core Explanation Panel */}
            <ExplanationPanel explanation={explanation} />

            {/* Component 2: Counterargument Card */}
            <CounterargumentCard 
              counterEvidence={explanation.counterEvidence} 
              risks={explanation.risks} 
              entityId={explanation.entityId} 
            />

            {/* Component 3: Evidence Explorer */}
            <EvidenceExplorer evidenceSources={explanation.evidenceSources} />

          </div>

          {/* Right sidebar - Thesis, Reasoning timelines, Comparison Engine */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Component 4: Thesis Viewer (applicable if not portfolio summary) */}
            {activeExplanationType !== 'Portfolio Explanation' && (
              <ThesisViewer thesisData={thesisData} />
            )}

            {/* Component 5: What Changed Comparison Component */}
            {selectedStockId === 'DANGCEM' && (
              <WhatChangedComparison 
                yesterdayState="Hold" 
                todayState="Buy Gradually" 
                reasons={[
                  'Retirement of short-term ₦50B commercial paper completed.',
                  'Kiln capacity utilization increased by 420 bps.',
                  'AAOIFI compliance ratios securely preserved under strict limits.'
                ]}
                entityId="DANGCEM"
              />
            )}
            
            {selectedStockId === 'MTNN' && (
              <WhatChangedComparison 
                yesterdayState="Possible Bottom" 
                todayState="Early Recovery" 
                reasons={[
                  'MoMo PSB active wallets growth audited at 5.4 million.',
                  'Broadband traffic volume increased by 18% Q-o-Q.',
                  'Tower lease indexing agreement finalized to lock operating expenses.'
                ]}
                entityId="MTNN"
              />
            )}

            {selectedStockId === 'JAIZBANK' && (
              <WhatChangedComparison 
                yesterdayState="Hold" 
                todayState="Maintain Asset" 
                reasons={[
                  'ACE Shariah Board certified compliant retail assets.',
                  'Non-Performing Finance ratio reduced to 3.8%.',
                  'Sovereign Sukuk allocation yield targets verified.'
                ]}
                entityId="JAIZBANK"
              />
            )}

            {activeExplanationType === 'Portfolio Explanation' && (
              <WhatChangedComparison 
                yesterdayState="Moderate Risk Profile" 
                todayState="High Integrity Balanced" 
                reasons={[
                  'Accumulation of JAIZBANK assets secured.',
                  'Total portfolio debt leverage reduced to 12.5%.',
                  'Fiduciary evidence quality metric upgraded to Very High.'
                ]}
                entityId="PORTFOLIO"
              />
            )}

            {/* Component 6: Historical Reasoning Timeline */}
            <ReasoningTimeline 
              history={explanation.history} 
              currentStage={
                activeExplanationType === 'Portfolio Explanation' 
                  ? 'Balanced Strategy' 
                  : 'Early Recovery Formation'
              } 
            />

          </div>

        </div>
      ) : (
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-12 text-center">
          <p className="text-xs text-zinc-500 font-mono uppercase">Engine Status: Diagnostics Failed</p>
          <p className="text-sm text-zinc-400 mt-2">Could not load the explanation object. Ensure mock databases are active.</p>
        </div>
      )}
    </div>
  );
};
