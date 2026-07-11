/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { useUIStore } from '../store/ui.store';
import { AmanahIntelligenceCore } from '../services/intelligenceCore.service';
import { 
  Cpu, Shield, Layers, HelpCircle, Sparkles, ArrowRight,
  TrendingUp, AlertCircle, Bookmark, BookOpen, CheckCircle,
  FileText, Activity, AlertTriangle, Scale, Lock, RefreshCw, ChevronDown, ChevronUp
} from 'lucide-react';
import { AgentOutput } from '../types/intelligence.types';
import { motion, AnimatePresence } from 'motion/react';

export default function IntelligenceCoreView() {
  const { stocks, holdings, settings } = usePortfolioStore();
  const [selectedTicker, setSelectedTicker] = useState<string>(stocks[0]?.ticker || 'DANGCEM');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'decision' | 'agents' | 'pipeline'>('decision');
  const [expandedAgent, setExpandedAgent] = useState<string | null>(null);

  // Find selected stock details
  const currentStock = useMemo(() => {
    return stocks.find(s => s.ticker === selectedTicker) || stocks[0];
  }, [stocks, selectedTicker]);

  // Execute pipeline
  const decisionObject = useMemo(() => {
    if (!currentStock) return null;
    return AmanahIntelligenceCore.runPipeline(currentStock, { holdings });
  }, [currentStock, holdings]);

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 1200);
  };

  const currencySymbol = settings.currency === 'NGN' ? '₦' : '$';
  const currencyRate = settings.currency === 'NGN' ? 1 : 0.00065;

  const formatMoney = (val: number) => {
    const converted = val * currencyRate;
    if (converted >= 1e12) {
      return `${currencySymbol}${(converted / 1e12).toFixed(2)}T`;
    }
    if (converted >= 1e9) {
      return `${currencySymbol}${(converted / 1e9).toFixed(2)}B`;
    }
    return `${currencySymbol}${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-zinc-150 dark:border-zinc-800 pb-5">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold font-display text-zinc-950 dark:text-white tracking-tight flex items-center gap-2.5">
            <Cpu className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            Amanah Intelligence Core
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
            Enterprise multi-agent reasoning architecture, modular pipeline analytics, and AAOIFI screening explainability.
          </p>
        </div>

        {/* Ticker Selector for Diagnostic Crossovers */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Asset Selection:</label>
          <select
            value={selectedTicker}
            onChange={(e) => setSelectedTicker(e.target.value)}
            className="py-1.5 px-3 text-xs font-semibold rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:border-emerald-600 outline-hidden"
          >
            {stocks.map(s => (
              <option key={s.ticker} value={s.ticker}>
                {s.ticker} — {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid 1: The Active Simulation Control & Pipeline logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Pipeline Controls & Execution Logs */}
        <div className="lg:col-span-4 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-50 dark:border-zinc-800 pb-2.5">
              <h3 className="text-xs font-bold text-zinc-950 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-600" /> Pipeline Orchestration
              </h3>
              <span className="text-[9px] font-mono font-bold text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-sm">11 STAGES</span>
            </div>
            
            <p className="text-xs text-zinc-500 leading-relaxed">
              Every query triggers our replaceable pipeline sequentially. Select an asset to execute the dry-run audits.
            </p>

            {/* Pipeline Stage Visualization */}
            <div className="space-y-2 mt-4 max-h-[280px] overflow-y-auto pr-1">
              {decisionObject?.pipelineStages.map((stage, idx) => (
                <div key={stage.id} className="flex items-center justify-between text-[11px] py-1.5 px-2 bg-zinc-50/50 dark:bg-zinc-850/45 rounded-lg border border-zinc-50 dark:border-zinc-800/40">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-[9px] flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <span className="font-bold text-zinc-800 dark:text-zinc-200">{stage.name}</span>
                      <p className="text-[9px] text-zinc-400">{stage.description}</p>
                    </div>
                  </div>
                  {isSimulating ? (
                    <span className="text-[10px] text-amber-500 font-mono font-semibold animate-pulse">Running...</span>
                  ) : (
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold flex items-center gap-0.5">
                      <CheckCircle className="w-3 h-3" /> Ready
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={handleSimulate}
            disabled={isSimulating}
            className="w-full mt-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm shadow-emerald-500/10 cursor-pointer disabled:opacity-50 transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
            {isSimulating ? 'Compiling Multi-Agent Synthesis...' : 'Re-Execute Reasoning Core'}
          </button>
        </div>

        {/* Unified Score Output Panel */}
        <div className="lg:col-span-8 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-5">
          <div className="flex justify-between items-center border-b border-zinc-50 dark:border-zinc-800 pb-2.5">
            <h3 className="text-xs font-bold text-zinc-950 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-emerald-600" /> Synthesis Outcome
            </h3>
            <span className="text-[10px] font-mono text-zinc-400">{currentStock?.ticker} Diagnostic</span>
          </div>

          {isSimulating ? (
            <div className="py-24 text-center flex flex-col items-center justify-center gap-3">
              <RefreshCw className="w-8 h-8 text-emerald-600 animate-spin" />
              <p className="text-xs text-zinc-500 font-semibold font-mono">Reconstructing scoring trees and combining confidence weights...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Big Score Card */}
              <div className="md:col-span-4 p-5 bg-zinc-50 dark:bg-zinc-850/50 border border-zinc-100 dark:border-zinc-800 rounded-xl flex flex-col justify-between text-center relative overflow-hidden">
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-bold">Amanah Composite Score</span>
                  <div className="text-5xl md:text-6xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-2">
                    {decisionObject?.overallScore}
                  </div>
                  <span className="text-[10px] text-zinc-400 block mt-1">out of 100 max</span>
                </div>

                <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <span className="text-[9px] text-zinc-400 block uppercase font-bold">Decision Target</span>
                  <span className={`inline-block font-black text-sm mt-1 uppercase px-3 py-1 rounded-full ${
                    decisionObject?.action === 'Avoid' 
                      ? 'bg-red-500/10 text-red-500 border border-red-500/20'
                      : decisionObject?.action === 'Buy' || decisionObject?.action === 'Buy Gradually'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                      : 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20'
                  }`}>
                    {decisionObject?.action}
                  </span>
                </div>
              </div>

              {/* Score breakdown metrics list */}
              <div className="md:col-span-8 flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Orchestrated Reasoner Overview</h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    {decisionObject?.summary}
                  </p>
                </div>

                {/* Score Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center">
                  <div className="p-2 bg-zinc-50/50 dark:bg-zinc-850/30 border border-zinc-100 dark:border-zinc-800/40 rounded-lg">
                    <span className="text-[9px] text-zinc-400 block">Shariah Screening</span>
                    <span className={`text-xs font-bold font-mono ${decisionObject?.scores.shariahScore === 100 ? 'text-emerald-600' : 'text-red-500'}`}>
                      {decisionObject?.scores.shariahScore === 100 ? 'Compliant' : 'Non-Halal'}
                    </span>
                  </div>
                  <div className="p-2 bg-zinc-50/50 dark:bg-zinc-850/30 border border-zinc-100 dark:border-zinc-800/40 rounded-lg">
                    <span className="text-[9px] text-zinc-400 block">Recovery Rating</span>
                    <span className="text-xs font-bold font-mono text-zinc-800 dark:text-zinc-200">{decisionObject?.scores.recoveryScore}/100</span>
                  </div>
                  <div className="p-2 bg-zinc-50/50 dark:bg-zinc-850/30 border border-zinc-100 dark:border-zinc-800/40 rounded-lg">
                    <span className="text-[9px] text-zinc-400 block">Catalyst Score</span>
                    <span className="text-xs font-bold font-mono text-zinc-800 dark:text-zinc-200">{decisionObject?.scores.catalystScore}/100</span>
                  </div>
                  <div className="p-2 bg-zinc-50/50 dark:bg-zinc-850/30 border border-zinc-100 dark:border-zinc-800/40 rounded-lg">
                    <span className="text-[9px] text-zinc-400 block">Fundamental Score</span>
                    <span className="text-xs font-bold font-mono text-zinc-800 dark:text-zinc-200">{decisionObject?.scores.fundamentalScore}/100</span>
                  </div>
                  <div className="p-2 bg-zinc-50/50 dark:bg-zinc-850/30 border border-zinc-100 dark:border-zinc-800/40 rounded-lg">
                    <span className="text-[9px] text-zinc-400 block">Valuation Score</span>
                    <span className="text-xs font-bold font-mono text-zinc-800 dark:text-zinc-200">{decisionObject?.scores.valuationScore}/100</span>
                  </div>
                  <div className="p-2 bg-zinc-50/50 dark:bg-zinc-850/30 border border-zinc-100 dark:border-zinc-800/40 rounded-lg">
                    <span className="text-[9px] text-zinc-400 block">Confidence Level</span>
                    <span className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400">{decisionObject?.confidence}</span>
                  </div>
                </div>

                <div className="p-3 bg-amber-50/40 dark:bg-amber-950/10 border border-amber-100/50 dark:border-amber-900/10 rounded-xl flex gap-2 text-[10px] text-amber-800 dark:text-amber-400">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <p><b>Business Logic Guard:</b> All calculations are completely internal. No third-party AI models have direct decision privileges over this compliance threshold.</p>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      {/* Tabs Selector for Deep Explanations */}
      <div className="border-b border-zinc-150 dark:border-zinc-800 flex gap-4">
        <button
          onClick={() => setActiveTab('decision')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider relative cursor-pointer ${
            activeTab === 'decision' ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-400 hover:text-zinc-650'
          }`}
        >
          Explainability Protocol
          {activeTab === 'decision' && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-emerald-500 rounded-full" />}
        </button>
        <button
          onClick={() => setActiveTab('agents')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider relative cursor-pointer ${
            activeTab === 'agents' ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-400 hover:text-zinc-650'
          }`}
        >
          Specialist Agent Matrix
          {activeTab === 'agents' && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-emerald-500 rounded-full" />}
        </button>
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider relative cursor-pointer ${
            activeTab === 'pipeline' ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-400 hover:text-zinc-650'
          }`}
        >
          Pipeline Diagnostics
          {activeTab === 'pipeline' && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-emerald-500 rounded-full" />}
        </button>
      </div>

      {/* Dynamic Tab Body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.12 }}
        >
          {activeTab === 'decision' && decisionObject && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Core Explainability */}
              <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl space-y-4 shadow-xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-950 dark:text-white border-b border-zinc-50 dark:border-zinc-800 pb-2 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-600" /> Explainability Audit Record
                </h4>
                
                <div className="space-y-3 text-xs leading-relaxed">
                  <div>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 block">Why this Verdict?</span>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-0.5">{decisionObject.explainability.whyExplanation}</p>
                  </div>
                  <div>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 block">Confidence Rationale</span>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-0.5">{decisionObject.explainability.confidenceExplanation}</p>
                  </div>
                  <div>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 block">Signals Checked</span>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {decisionObject.explainability.signalsUsed.map((sig, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-[10px] text-zinc-600 dark:text-zinc-300 rounded-md font-medium">
                          {sig}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Signals Ledger */}
              <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl space-y-4 shadow-xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-950 dark:text-white border-b border-zinc-50 dark:border-zinc-800 pb-2 flex items-center gap-1.5">
                  <Bookmark className="w-4 h-4 text-emerald-600" /> Empirical Evidence Ledger
                </h4>
                
                <div className="space-y-3.5 text-xs">
                  <div>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 block">Primary Fact-Based Evidence</span>
                    <ul className="list-disc pl-4 mt-1 text-zinc-500 dark:text-zinc-400 space-y-1.5">
                      {decisionObject.explainability.directEvidence.slice(0, 4).map((ev, idx) => (
                        <li key={idx}>{ev}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-1.5 border-t border-zinc-100 dark:border-zinc-800">
                    <div>
                      <span className="font-bold text-zinc-800 dark:text-zinc-300 block">Deliberately Ignored Noise</span>
                      <ul className="list-disc pl-4 mt-1 text-[10px] text-zinc-400 space-y-1">
                        {decisionObject.explainability.ignoredSignals.map((ig, idx) => (
                          <li key={idx}>{ig}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="font-bold text-zinc-800 dark:text-zinc-300 block">Missing Audit Details</span>
                      <ul className="list-disc pl-4 mt-1 text-[10px] text-zinc-400 space-y-1">
                        {decisionObject.explainability.missingInformation.map((mi, idx) => (
                          <li key={idx}>{mi}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-50 dark:border-zinc-800 flex items-center justify-between">
                    <span className="text-[10px] text-zinc-400 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-zinc-400" /> Sovereign Citations:
                    </span>
                    <div className="flex gap-1.5">
                      {decisionObject.explainability.citations.map((c, i) => (
                        <span key={i} className="text-[9px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded-sm">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {activeTab === 'agents' && decisionObject && (
            <div className="space-y-4">
              <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold block">Independent Specialist Agent Verdicts</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(Object.values(decisionObject.agentOutputs) as AgentOutput[]).map((agent) => {
                  const isExpanded = expandedAgent === agent.agentId;
                  const scoreColor = agent.score >= 80 ? 'text-emerald-600' : agent.score >= 60 ? 'text-amber-500' : 'text-red-500';
                  
                  return (
                    <div 
                      key={agent.agentId} 
                      className="p-4 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-xl flex flex-col justify-between transition-all"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-bold text-xs text-zinc-900 dark:text-white flex items-center gap-1">
                            {agent.agentName}
                          </span>
                          <span className="text-[9px] font-mono text-zinc-400">{agent.agentId}</span>
                        </div>
                        <div className="text-right">
                          <span className={`text-sm font-black font-mono block ${scoreColor}`}>{agent.score}/100</span>
                          <span className="text-[9px] font-mono text-zinc-400">Confidence: {agent.confidence}</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed mt-2.5">
                        {agent.reasoning}
                      </p>

                      <div className="border-t border-zinc-50 dark:border-zinc-800/60 mt-3 pt-2.5 flex items-center justify-between text-[10px]">
                        <span className="text-zinc-400 italic">"{agent.summary}"</span>
                        <button 
                          onClick={() => setExpandedAgent(isExpanded ? null : agent.agentId)}
                          className="text-emerald-600 dark:text-emerald-400 hover:underline font-bold flex items-center gap-0.5 cursor-pointer"
                        >
                          {isExpanded ? 'Hide Signals' : 'View Signals'}
                          {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      </div>

                      {isExpanded && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          className="pt-2 mt-2 border-t border-zinc-100 dark:border-zinc-850 space-y-2 text-[10px]"
                        >
                          {agent.positiveSignals.length > 0 && (
                            <div>
                              <span className="font-bold text-emerald-600">● Positive Indicators:</span>
                              <ul className="list-disc pl-4 text-zinc-500 mt-0.5 space-y-0.5">
                                {agent.positiveSignals.map((s, idx) => <li key={idx}>{s}</li>)}
                              </ul>
                            </div>
                          )}
                          {agent.negativeSignals.length > 0 && (
                            <div>
                              <span className="font-bold text-red-500">● Risk / Negative Indicators:</span>
                              <ul className="list-disc pl-4 text-zinc-500 mt-0.5 space-y-0.5">
                                {agent.negativeSignals.map((s, idx) => <li key={idx}>{s}</li>)}
                              </ul>
                            </div>
                          )}
                          <div>
                            <span className="font-bold text-zinc-700 dark:text-zinc-400">● Hard Evidence Log:</span>
                            <ul className="list-disc pl-4 text-zinc-400 mt-0.5 space-y-0.5">
                              {agent.evidence.map((e, idx) => <li key={idx}>{e}</li>)}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'pipeline' && decisionObject && (
            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl space-y-5">
              <div className="flex justify-between items-center border-b border-zinc-50 dark:border-zinc-800 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-950 dark:text-white">Orchestration Crossover Debug Log</span>
                <span className="text-[10px] text-zinc-400 font-mono">Status: Pure Deterministic Pipeline</span>
              </div>
              
              <div className="relative border-l-2 border-emerald-500/30 pl-5 ml-2.5 space-y-6">
                {decisionObject.pipelineStages.map((stage, i) => (
                  <div key={stage.id} className="relative">
                    <span className="absolute -left-[27.5px] top-0.5 w-3.5 h-3.5 bg-emerald-600 border border-white dark:border-zinc-900 rounded-full flex items-center justify-center text-[8px] text-white font-mono">
                      {i + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-zinc-900 dark:text-white">{stage.name} Stage</span>
                        <span className="text-[9px] font-mono text-zinc-400">ID: {stage.id}</span>
                        <span className="text-[9px] font-mono text-emerald-600 bg-emerald-500/10 px-1.5 py-0.2 rounded-sm font-bold uppercase">Success</span>
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">{stage.description}</p>
                      <span className="text-[9px] text-zinc-400 block mt-1 font-mono">Executed: {new Date(stage.updatedAt).toISOString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ROADMAP / COMING SOON ROADMAP PLACEHOLDERS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Investment Committee Voting */}
        <div className="p-5 bg-zinc-50/50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl flex flex-col justify-between relative overflow-hidden h-48 group">
          <div className="absolute top-3 right-4 text-[9px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-md">
            Phase 6 Coming Soon
          </div>
          <div>
            <div className="flex items-center gap-2 text-zinc-800 dark:text-white">
              <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Investment Committee</h4>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-2.5 leading-relaxed">
              Consensual voting dashboard compiling agent verdicts into binding advisory minutes. This will allow the sovereign board members to mock vote on capital deployments.
            </p>
          </div>
          <span className="text-[10px] text-zinc-400 flex items-center gap-0.5 group-hover:text-emerald-600 transition-colors">
            Read blueprint specification <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        {/* Card 2: Recovery Intelligence Engine */}
        <div className="p-5 bg-zinc-50/50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl flex flex-col justify-between relative overflow-hidden h-48 group">
          <div className="absolute top-3 right-4 text-[9px] font-bold px-2 py-0.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-md">
            Phase 5 Coming Soon
          </div>
          <div>
            <div className="flex items-center gap-2 text-zinc-800 dark:text-white">
              <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Recovery Intelligence</h4>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-2.5 leading-relaxed">
              Diagnostic module for distressed equities under corporate debt restructure or strategic sector transition. Establishes deep capital-recovery probability tracks.
            </p>
          </div>
          <span className="text-[10px] text-zinc-400 flex items-center gap-0.5 group-hover:text-emerald-600 transition-colors">
            Read blueprint specification <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        {/* Card 3: Enterprise Future Gemini Core */}
        <div className="p-5 bg-zinc-50/50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl flex flex-col justify-between relative overflow-hidden h-48 group">
          <div className="absolute top-3 right-4 text-[9px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-md">
            API Isolation
          </div>
          <div>
            <div className="flex items-center gap-2 text-zinc-800 dark:text-white">
              <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Future AI Pipeline</h4>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-2.5 leading-relaxed">
              Designed to connect Gemini/OpenAI interfaces strictly for natural language reasoning. Absolute barrier protects the underlying Shariah/financial rules from hallucination.
            </p>
          </div>
          <span className="text-[10px] text-zinc-400 flex items-center gap-0.5 group-hover:text-emerald-600 transition-colors">
            Read blueprint specification <ArrowRight className="w-3 h-3" />
          </span>
        </div>

      </div>

    </div>
  );
}
