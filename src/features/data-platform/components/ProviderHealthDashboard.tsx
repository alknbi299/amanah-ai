/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useDataPlatformStore } from '../store/data-platform.store';
import { 
  Wifi, 
  WifiOff, 
  RefreshCw, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Database, 
  FileSpreadsheet, 
  Settings, 
  History, 
  FileText, 
  Clock, 
  Server, 
  ArrowRight, 
  Check, 
  Search,
  Upload,
  Layers,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProviderHealthDashboard: React.FC = () => {
  const {
    providers,
    syncLogs,
    conflicts,
    dataQuality,
    offlineQueue,
    retryQueue,
    isOnline,
    activeProviderMapping,
    triggerSync,
    resolveConflict,
    toggleOnlineState,
    changeActiveProvider,
    importCSVFile,
    processRetryQueue,
    clearOfflineQueue,
    clearRetryQueue
  } = useDataPlatformStore();

  const [activeTab, setActiveTab] = useState<'health' | 'mappings' | 'sync' | 'conflicts' | 'offline' | 'csv'>('health');
  const [csvText, setCsvText] = useState<string>(
    `ticker,type,shares,price\nDANGCEM,BUY,1200,248.50\nMTNN,BUY,4500,198.00\nACCESSCORP,SELL,800,22.10\nINVALID_TICKER,BUY,abc,100`
  );
  const [importResult, setImportResult] = useState<any | null>(null);
  const [searchTicker, setSearchTicker] = useState<string>('');
  const [isSyncingAll, setIsSyncingAll] = useState<boolean>(false);

  // Stats calculation
  const totalProviders = providers.length;
  const onlineProviders = providers.filter(p => p.status === 'online' || p.status === 'syncing').length;
  const degradedProviders = providers.filter(p => p.status === 'degraded').length;
  const offlineCount = providers.filter(p => p.status === 'offline').length;
  const pendingOfflineTx = offlineQueue.length;
  const activeConflicts = conflicts.filter(c => !c.resolved).length;

  const handleSyncAll = async () => {
    setIsSyncingAll(true);
    const syncPromises = providers.map(p => triggerSync(p.id, 'manual'));
    await Promise.all(syncPromises);
    setIsSyncingAll(false);
  };

  const handleTriggerSingleSync = async (providerId: string) => {
    await triggerSync(providerId, 'manual');
  };

  const handleImportCSV = () => {
    const res = importCSVFile('portfolio_deployment.csv', csvText);
    setImportResult(res.result);
  };

  const loadSampleCSVTemplate = (type: 'portfolio' | 'dividends') => {
    if (type === 'portfolio') {
      setCsvText(`ticker,type,shares,price\nDANGCEM,BUY,1200,248.50\nMTNN,BUY,4500,198.00\nACCESSCORP,SELL,800,22.10\nINVALID_TICKER,BUY,abc,100`);
    } else {
      setCsvText(`ticker,amount,exDividendDate,paymentDate\nDANGCEM,30.00,2026-07-15,2026-07-28\nMTNN,10.50,2026-07-20,2026-08-05\nGTCO,2.80,2026-07-10,2026-07-25`);
    }
    setImportResult(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-1 sm:px-4 py-3">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-5 rounded-xl border border-zinc-150 dark:border-zinc-850 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
              <Database className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-xl font-bold text-zinc-900 dark:text-white font-display tracking-tight">
                Live Data Integration Platform™
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Dynamic pipeline adapters, normalization layers, offline queue managers, and data audit registries.
              </p>
            </div>
          </div>
        </div>

        {/* Global Connection Controls */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Online/Offline Simulator Switch */}
          <button
            onClick={toggleOnlineState}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono font-medium transition-all cursor-pointer ${
              isOnline 
                ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100'
                : 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 hover:bg-red-100'
            }`}
          >
            {isOnline ? (
              <>
                <Wifi className="w-4 h-4 text-emerald-500 animate-pulse" />
                <span>ONLINE MODE ACTIVE</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-red-500 animate-bounce" />
                <span>OFFLINE MODE SIMULATION</span>
              </>
            )}
          </button>

          <button
            onClick={handleSyncAll}
            disabled={isSyncingAll || !isOnline}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-medium border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 transition-colors ${
              !isOnline ? 'opacity-50 cursor-not-allowed' : 'hover:bg-zinc-50 dark:hover:bg-zinc-900 cursor-pointer'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncingAll ? 'animate-spin' : ''}`} />
            <span>FORCE SYNC ALL</span>
          </button>
        </div>
      </div>

      {/* OFFLINE MODE BANNER */}
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 p-3.5 rounded-xl flex items-start gap-3 text-amber-800 dark:text-amber-400"
        >
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <span className="text-sm font-bold block">Offline-First Engine Simulated</span>
            <span className="text-xs">
              Live APIs are bypassed. Transactions are stored in the local memory queue (Tab 5) and will automatically sync once Online Mode is re-enabled.
            </span>
          </div>
        </motion.div>
      )}

      {/* TOP OPERATIONS METRICS PANEL */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-150 dark:border-zinc-850">
          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider block">Connection Status</span>
          <div className="flex items-center gap-2 mt-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-red-500 animate-bounce'}`} />
            <span className="text-lg font-bold text-zinc-800 dark:text-zinc-100 font-mono">
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-150 dark:border-zinc-850">
          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider block">API Providers</span>
          <div className="flex items-center justify-between mt-2">
            <span className="text-lg font-bold text-zinc-800 dark:text-zinc-100 font-mono">
              {onlineProviders} <span className="text-xs text-zinc-400 font-normal">/ {totalProviders}</span>
            </span>
            <div className="flex gap-1 text-[10px] font-mono">
              {degradedProviders > 0 && <span className="text-amber-500">({degradedProviders} Deg)</span>}
              {offlineCount > 0 && <span className="text-red-500">({offlineCount} Off)</span>}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-150 dark:border-zinc-850">
          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider block">Data Quality Index</span>
          <div className="flex items-center gap-2 mt-2">
            <Activity className="w-4 h-4 text-emerald-500" />
            <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 font-mono">
              94.5%
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-150 dark:border-zinc-850">
          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider block">Data Conflicts</span>
          <div className="flex items-center gap-2 mt-2">
            <span className={`w-2 h-2 rounded-full ${activeConflicts > 0 ? 'bg-amber-500 animate-ping' : 'bg-zinc-300'}`} />
            <span className={`text-lg font-bold font-mono ${activeConflicts > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-zinc-500'}`}>
              {activeConflicts}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-150 dark:border-zinc-850 col-span-2 lg:col-span-1">
          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider block">Pending Queue (Offline)</span>
          <div className="flex items-center gap-2 mt-2">
            <Database className="w-4 h-4 text-zinc-400" />
            <span className={`text-lg font-bold font-mono ${pendingOfflineTx > 0 ? 'text-blue-500' : 'text-zinc-500'}`}>
              {pendingOfflineTx} <span className="text-[10px] text-zinc-400 font-normal">items</span>
            </span>
          </div>
        </div>
      </div>

      {/* INTERACTIVE NAVIGATION TABS */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto scrollbar-hide">
        {[
          { id: 'health', label: 'Provider Registry', icon: Server },
          { id: 'mappings', label: 'Active Mappings', icon: Settings },
          { id: 'sync', label: 'Sync Logs & Retries', icon: History },
          { id: 'conflicts', label: 'Discrepancy Ledger', icon: AlertTriangle },
          { id: 'offline', label: 'Cache & Offline Queue', icon: Database },
          { id: 'csv', label: 'CSV/Excel Importer', icon: FileSpreadsheet }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 text-xs font-mono font-medium whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-emerald-50/10'
                  : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.id === 'conflicts' && activeConflicts > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold">
                  {activeConflicts}
                </span>
              )}
              {tab.id === 'offline' && pendingOfflineTx > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-blue-500 text-white text-[10px] font-bold">
                  {pendingOfflineTx}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TABBED INTERFACES PANELS */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {activeTab === 'health' && (
            <motion.div
              key="health"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Health Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {providers.map(provider => {
                  let statusColor = 'bg-zinc-100 text-zinc-600 dark:bg-zinc-850 dark:text-zinc-400';
                  let pulseColor = 'bg-zinc-400';
                  if (provider.status === 'online') {
                    statusColor = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-200/50';
                    pulseColor = 'bg-emerald-500 animate-pulse';
                  } else if (provider.status === 'degraded') {
                    statusColor = 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-200/50';
                    pulseColor = 'bg-amber-500 animate-pulse';
                  } else if (provider.status === 'offline') {
                    statusColor = 'bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-200/50';
                    pulseColor = 'bg-red-500';
                  } else if (provider.status === 'syncing') {
                    statusColor = 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400 border border-blue-200/50';
                    pulseColor = 'bg-blue-500 animate-spin';
                  }

                  return (
                    <div 
                      key={provider.id} 
                      className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-xl p-5 shadow-xs flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">PROVIDER TYPE: {provider.type}</span>
                            <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 mt-1">{provider.name}</h3>
                          </div>
                          <span className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${statusColor}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${pulseColor}`} />
                            {provider.status}
                          </span>
                        </div>

                        {provider.errorMessage && (
                          <div className="text-[10.5px] bg-red-50/50 dark:bg-red-950/10 border border-red-150 dark:border-red-900/40 p-2 rounded text-red-600 dark:text-red-400 font-mono">
                            {provider.errorMessage}
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-y-2.5 gap-x-2 pt-2 border-t border-zinc-100 dark:border-zinc-850/70 text-xs font-mono text-zinc-500">
                          <div>
                            <span className="text-[9.5px] text-zinc-400 block uppercase">LAST SUCCESSFUL SYNC</span>
                            <span className="text-zinc-700 dark:text-zinc-300">
                              {provider.lastSuccessfulSync ? new Date(provider.lastSuccessfulSync).toLocaleTimeString() : 'Never'}
                            </span>
                          </div>
                          <div>
                            <span className="text-[9.5px] text-zinc-400 block uppercase">AVG LATENCY</span>
                            <span className="text-zinc-700 dark:text-zinc-300">{provider.avgResponseTimeMs}ms</span>
                          </div>
                          <div>
                            <span className="text-[9.5px] text-zinc-400 block uppercase">RECORDS PROCESSED</span>
                            <span className="text-zinc-700 dark:text-zinc-300 font-bold">{provider.recordsUpdatedCount}</span>
                          </div>
                          <div>
                            <span className="text-[9.5px] text-zinc-400 block uppercase">ANOMALIES</span>
                            <span className={`font-bold ${provider.validationErrorsCount > 0 ? 'text-amber-500' : 'text-zinc-400'}`}>
                              {provider.validationErrorsCount} cases
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-850/50 flex items-center justify-end">
                        <button
                          onClick={() => handleTriggerSingleSync(provider.id)}
                          disabled={provider.status === 'syncing' || (!isOnline && provider.id !== 'manual-entry')}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 transition-colors ${
                            provider.status === 'syncing' || (!isOnline && provider.id !== 'manual-entry')
                              ? 'opacity-40 cursor-not-allowed'
                              : 'hover:bg-zinc-50 dark:hover:bg-zinc-950 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer'
                          }`}
                        >
                          <RefreshCw className={`w-3 h-3 ${provider.status === 'syncing' ? 'animate-spin' : ''}`} />
                          Sync Now
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'mappings' && (
            <motion.div
              key="mappings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-xl p-5 shadow-xs"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-150 dark:border-zinc-850">
                <div>
                  <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 font-mono uppercase">Unified Mapping Configurations</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Route different asset classes and transaction pipelines to specific adapters instantly without refactoring downstream analytical frameworks.
                  </p>
                </div>
              </div>

              {/* Mappings Form */}
              <div className="mt-6 space-y-4">
                {[
                  { key: 'prices', label: 'Market Prices Feed', desc: 'Streams current prices, stock ticker changes and volume data.' },
                  { key: 'fundamentals', label: 'Fundamentals Registry', desc: 'Provides market caps, PE/PB ratios, and compliance flags.' },
                  { key: 'financials', label: 'Financial Statements Service', desc: 'Retrieves quarterly/annual balance sheets and audit statuses.' },
                  { key: 'dividends', label: 'Dividends & Purification Data', desc: 'Calculates purifying fractions and ex-dates.' },
                  { key: 'corporateActions', label: 'Corporate Actions Engine', desc: 'Tracks bonuses, splits, and company structure updates.' },
                  { key: 'news', label: 'Global News Feed & Sentiment', desc: 'Fetches relevant corporate bulletins and provides impact scoring.' },
                  { key: 'history', label: 'Historical Tick Archive', desc: 'Saves historical close and high ticks.' },
                  { key: 'watchlists', label: 'Strategic Watchlist Storage', desc: 'Saves selected stocks in personal portfolios.' },
                  { key: 'transactions', label: 'Portfolio Transactions Database', desc: 'Authenticates and archives ledger activities.' }
                ].map(mapping => {
                  const currentSelected = activeProviderMapping[mapping.key];
                  
                  return (
                    <div 
                      key={mapping.key} 
                      className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-3.5 bg-zinc-50 dark:bg-zinc-950/20 border border-zinc-150 dark:border-zinc-850 rounded-xl"
                    >
                      <div>
                        <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block font-mono">{mapping.label}</span>
                        <span className="text-[11px] text-zinc-400 block mt-0.5">{mapping.desc}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-400">ACTIVE ADAPTER:</span>
                        <select
                          value={currentSelected}
                          onChange={(e) => changeActiveProvider(mapping.key, e.target.value)}
                          className="px-3 py-1.5 text-xs font-mono border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                        >
                          {providers.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Quality Recalculator Info */}
              <div className="mt-6 bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-150 dark:border-emerald-900/30 p-3.5 rounded-xl text-xs text-emerald-800 dark:text-emerald-400 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Dynamic Quality Audit Recalculator Active</span>
                  <span className="block mt-0.5">
                    Modifying active mappings instantly triggers audit pipeline evaluations. Shifting key prices and ratio streams to secondary adapters (like Yahoo Scrapers or slow gateways) dynamically decreases aggregate confidence scores of relevant stocks inside Amanah AI.
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'sync' && (
            <motion.div
              key="sync"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Retry Queue Container if exists */}
              {retryQueue.length > 0 && (
                <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-850 rounded-xl p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4.5 h-4.5 text-amber-500" />
                      <h4 className="text-sm font-bold text-amber-800 dark:text-amber-400 font-mono uppercase">Retry Queue Center ({retryQueue.length})</h4>
                    </div>
                    <button
                      onClick={processRetryQueue}
                      disabled={!isOnline}
                      className={`px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded text-[11px] font-mono cursor-pointer ${!isOnline ? 'opacity-40' : ''}`}
                    >
                      Force Process Retries
                    </button>
                  </div>
                  <div className="mt-3 space-y-2">
                    {retryQueue.map(item => (
                      <div key={item.id} className="flex items-center justify-between bg-white dark:bg-zinc-950 border border-amber-150 dark:border-amber-900/40 p-2.5 rounded text-xs font-mono">
                        <div>
                          <span className="font-bold text-zinc-700 dark:text-zinc-300">PROVIDER: {item.providerId}</span>
                          <span className="text-zinc-400 mx-2">|</span>
                          <span className="text-amber-600">ACTION: {item.action}</span>
                          <span className="text-zinc-400 mx-2">|</span>
                          <span className="text-red-500">{item.errorMessage}</span>
                        </div>
                        <span className="text-zinc-400">Retry #{item.retryCount + 1}/{item.maxRetries}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sync Logs Table */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-150 dark:border-zinc-850">
                  <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 font-mono uppercase">System Sync History Log</h3>
                  <span className="text-xs font-mono text-zinc-400">Audit Trail of System-wide Refresh Cycles</span>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="border-b border-zinc-100 dark:border-zinc-800 text-zinc-400">
                        <th className="py-2.5">TIMESTAMP</th>
                        <th className="py-2.5">PROVIDER</th>
                        <th className="py-2.5">TYPE</th>
                        <th className="py-2.5">STATUS</th>
                        <th className="py-2.5 text-right">RECORDS</th>
                        <th className="py-2.5 text-right">DURATION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-850/50 text-zinc-700 dark:text-zinc-300">
                      {syncLogs.map(log => {
                        let statusColor = 'text-emerald-600';
                        if (log.status === 'failed') statusColor = 'text-red-500';
                        if (log.status === 'running') statusColor = 'text-blue-500 animate-pulse';

                        return (
                          <tr key={log.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-950/20">
                            <td className="py-3 font-mono text-zinc-400">{new Date(log.timestamp).toLocaleTimeString()}</td>
                            <td className="py-3 font-bold text-zinc-800 dark:text-zinc-200">{log.providerId}</td>
                            <td className="py-3 uppercase text-zinc-500">{log.type}</td>
                            <td className={`py-3 font-bold ${statusColor}`}>
                              <span className="flex items-center gap-1.5 uppercase">
                                {log.status === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                                {log.status === 'failed' && <XCircle className="w-3.5 h-3.5 text-red-500" />}
                                {log.status === 'running' && <RefreshCw className="w-3.5 h-3.5 text-blue-500 animate-spin" />}
                                {log.status}
                              </span>
                              {log.errorMessage && <span className="block text-[10px] text-red-400 font-normal normal-case mt-0.5">{log.errorMessage}</span>}
                            </td>
                            <td className="py-3 text-right font-bold">{log.recordsCount}</td>
                            <td className="py-3 text-right text-zinc-400">{log.durationMs}ms</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'conflicts' && (
            <motion.div
              key="conflicts"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Conflict Manager overview */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-xl p-5 shadow-xs">
                <div>
                  <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 font-mono uppercase">Discrepancy Audit Ledger</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Conflicts detected when comparing data feeds across multiple providers. Downstream analytical engines pause on conflicting key ratios until a definitive value is established.
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  {conflicts.map(conflict => {
                    let severityColor = 'bg-zinc-100 text-zinc-600';
                    if (conflict.severity === 'high') severityColor = 'bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-200/50';
                    if (conflict.severity === 'medium') severityColor = 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-200/50';

                    return (
                      <div 
                        key={conflict.id} 
                        className={`border rounded-xl p-4 transition-all ${
                          conflict.resolved 
                            ? 'bg-zinc-50/50 dark:bg-zinc-950/10 border-zinc-150 dark:border-zinc-850 opacity-70' 
                            : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-xs'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-100 dark:border-zinc-850/50">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                              {conflict.ticker}
                            </span>
                            <span className="text-xs font-mono text-zinc-500">
                              Field: <strong className="text-zinc-700 dark:text-zinc-300 font-medium">{conflict.fieldName}</strong>
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${severityColor}`}>
                              {conflict.severity} RISK
                            </span>
                            {conflict.resolved ? (
                              <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold uppercase bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded">
                                <Check className="w-3.5 h-3.5" /> Resolved
                              </span>
                            ) : (
                              <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400 font-bold uppercase bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded">
                                Pending Action
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Explanation */}
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-3 font-sans leading-relaxed">
                          {conflict.explanation}
                        </p>

                        {/* Values comparison block */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-xs font-mono">
                          {/* Provider A */}
                          <div className="p-3 bg-zinc-50 dark:bg-zinc-950/30 border border-zinc-150 dark:border-zinc-850 rounded-lg">
                            <span className="text-[9.5px] text-zinc-400 block uppercase">SOURCE A: {conflict.providerA}</span>
                            <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mt-1 block">
                              {String(conflict.valueProviderA)}
                            </span>
                            {!conflict.resolved && (
                              <button
                                onClick={() => resolveConflict(conflict.id, conflict.valueProviderA, 'manual')}
                                className="mt-2.5 w-full py-1 text-center border border-zinc-200 dark:border-zinc-800 text-[10px] text-zinc-600 dark:text-zinc-400 hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-emerald-950/20 dark:hover:text-emerald-400 rounded transition-colors font-bold cursor-pointer"
                              >
                                Select Value A
                              </button>
                            )}
                          </div>

                          {/* Provider B */}
                          <div className="p-3 bg-zinc-50 dark:bg-zinc-950/30 border border-zinc-150 dark:border-zinc-850 rounded-lg">
                            <span className="text-[9.5px] text-zinc-400 block uppercase">SOURCE B: {conflict.providerB}</span>
                            <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mt-1 block">
                              {String(conflict.valueProviderB)}
                            </span>
                            {!conflict.resolved && (
                              <button
                                onClick={() => resolveConflict(conflict.id, conflict.valueProviderB, 'manual')}
                                className="mt-2.5 w-full py-1 text-center border border-zinc-200 dark:border-zinc-800 text-[10px] text-zinc-600 dark:text-zinc-400 hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-emerald-950/20 dark:hover:text-emerald-400 rounded transition-colors font-bold cursor-pointer"
                              >
                                Select Value B
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Resolved detail footer */}
                        {conflict.resolved && (
                          <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-850/50 text-xs font-mono text-zinc-500 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <span>
                              Resolved value established: <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{String(conflict.resolvedValue)}</strong>
                            </span>
                            <span>
                              Method: <strong className="text-zinc-700 dark:text-zinc-300 font-medium uppercase">{conflict.resolvedBy}</strong> at {conflict.resolvedAt ? new Date(conflict.resolvedAt).toLocaleTimeString() : ''}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'offline' && (
            <motion.div
              key="offline"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Cache Stats Card */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-150 dark:border-zinc-850">
                  <div>
                    <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 font-mono uppercase">Offline Caching & Memory Allocations</h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Amanah AI caches fetched quotes, fundamentals, and compliance metrics to ensure instant load speeds and local fallback availability during connection drops.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-950/20 border border-zinc-150 dark:border-zinc-850 rounded-xl">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">Allocated Cache Keys</span>
                    <span className="text-2xl font-bold font-mono text-zinc-800 dark:text-zinc-200 mt-1.5 block">12</span>
                  </div>
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-950/20 border border-zinc-150 dark:border-zinc-850 rounded-xl">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">Active Memory Keys (Valid)</span>
                    <span className="text-2xl font-bold font-mono text-emerald-600 mt-1.5 block">12</span>
                  </div>
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-950/20 border border-zinc-150 dark:border-zinc-850 rounded-xl">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">Expired / Invalidated Keys</span>
                    <span className="text-2xl font-bold font-mono text-zinc-400 mt-1.5 block">0</span>
                  </div>
                </div>
              </div>

              {/* Pending Writes Queue */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-150 dark:border-zinc-850">
                  <div>
                    <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 font-mono uppercase">Pending Transaction queue (Offline writes)</h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Operations recorded while Offline simulation was active. Enabling Online mode lets you flush these transactions seamlessly.
                    </p>
                  </div>
                  {offlineQueue.length > 0 && (
                    <button
                      onClick={clearOfflineQueue}
                      className="px-2.5 py-1 text-xs font-mono border border-zinc-200 dark:border-zinc-800 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded cursor-pointer"
                    >
                      Clear Queue
                    </button>
                  )}
                </div>

                {offlineQueue.length === 0 ? (
                  <div className="py-12 text-center text-zinc-400 font-mono text-xs">
                    <CheckCircle2 className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
                    <span>No pending offline operations. Everything is fully synchronized.</span>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {offlineQueue.map((item, idx) => (
                      <div 
                        key={item.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-zinc-50 dark:bg-zinc-950/30 border border-zinc-150 dark:border-zinc-850 rounded-xl text-xs font-mono"
                      >
                        <div>
                          <span className="font-bold text-zinc-800 dark:text-zinc-200">ACTION: {item.action}</span>
                          <span className="text-zinc-400 mx-2">|</span>
                          <span className="text-zinc-500">TICKER: {item.payload.ticker}</span>
                          <span className="text-zinc-400 mx-2">|</span>
                          <span className="text-zinc-500">TYPE: {item.payload.type}</span>
                          <span className="text-zinc-400 mx-2">|</span>
                          <span className="text-zinc-500">SHARES: {item.payload.shares}</span>
                          <span className="text-zinc-400 mx-2">|</span>
                          <span className="text-zinc-500">PRICE: ₦{item.payload.price}</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-zinc-400 text-[10px]">{new Date(item.timestamp).toLocaleTimeString()}</span>
                          <span className="px-2 py-0.5 text-[9.5px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400 rounded uppercase">
                            Pending Sync
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'csv' && (
            <motion.div
              key="csv"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {/* CSV Editor Panel */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-xl p-5 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-150 dark:border-zinc-850">
                    <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 font-mono uppercase">CSV Ingestion Workspace</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => loadSampleCSVTemplate('portfolio')}
                        className="px-2 py-1 text-[10.5px] font-mono border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-950 text-zinc-600 dark:text-zinc-400 rounded cursor-pointer"
                      >
                        Portfolio Sample
                      </button>
                      <button
                        onClick={() => loadSampleCSVTemplate('dividends')}
                        className="px-2 py-1 text-[10.5px] font-mono border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-950 text-zinc-600 dark:text-zinc-400 rounded cursor-pointer"
                      >
                        Dividends Sample
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-400 mt-3 mb-4 leading-relaxed">
                    Raw comma-delimited strings entered below simulate files uploaded from offline sheets or broker ledger statements. Validation tests headers and types before parsing.
                  </p>

                  <textarea
                    value={csvText}
                    onChange={(e) => setCsvText(e.target.value)}
                    rows={8}
                    className="w-full p-3 font-mono text-xs border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 rounded-xl focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-850/50 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-zinc-400">Lines detected: {csvText.split('\n').filter(Boolean).length}</span>
                  <button
                    onClick={handleImportCSV}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-mono font-medium transition-all cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Process Ingestion
                  </button>
                </div>
              </div>

              {/* Import Results Panel */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-xl p-5 shadow-xs">
                <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 font-mono uppercase pb-4 border-b border-zinc-150 dark:border-zinc-850">
                  Ingestion Results Audit
                </h3>

                {importResult ? (
                  <div className="mt-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-150 dark:border-emerald-900/30 rounded-xl text-center">
                        <span className="text-[10px] font-mono text-zinc-400 block uppercase">SUCCESSFUL ROWS</span>
                        <span className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400 block mt-1">
                          {importResult.successCount}
                        </span>
                      </div>
                      <div className="p-3 bg-red-50/50 dark:bg-red-950/10 border border-red-150 dark:border-red-900/30 rounded-xl text-center">
                        <span className="text-[10px] font-mono text-zinc-400 block uppercase">FAILED ROWS</span>
                        <span className="text-xl font-bold font-mono text-red-500 block mt-1">
                          {importResult.failureCount}
                        </span>
                      </div>
                    </div>

                    {/* Imported Tickers list */}
                    {importResult.importedTickers.length > 0 && (
                      <div className="text-xs font-mono">
                        <span className="text-zinc-400 uppercase text-[9.5px]">IMPORTED TICKER SYMBOLS</span>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {importResult.importedTickers.map((ticker: string) => (
                            <span key={ticker} className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-zinc-800 dark:text-zinc-200">
                              {ticker}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Parser Error Log */}
                    {importResult.errors.length > 0 && (
                      <div className="text-xs font-mono">
                        <span className="text-zinc-400 uppercase text-[9.5px]">CSV PARSING COMPLIANCE ALERTS</span>
                        <div className="mt-1.5 space-y-1.5 max-h-[160px] overflow-y-auto">
                          {importResult.errors.map((err: any, idx: number) => (
                            <div key={idx} className="p-2 border border-red-100 dark:border-red-950/40 bg-red-50/20 rounded text-red-600 dark:text-red-400 text-[11px]">
                              <strong>Row {err.row} ({err.column}):</strong> {err.message}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-20 text-center text-zinc-400 font-mono text-xs">
                    <FileSpreadsheet className="w-10 h-10 text-zinc-300 mx-auto mb-2" />
                    <span>Provide valid CSV raw lines and execute ingestion to inspect parsed audit trails.</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FOOTER DATA QUALITY INDEX & MATRIX */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-xl p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-150 dark:border-zinc-850">
          <div>
            <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 font-mono uppercase">Asset Quality & Audit Matrix</h3>
            <p className="text-xs text-zinc-400 mt-1">
              Data Quality index scored dynamically per ticker using freshness parameters, completeness index, and source adapter ratings.
            </p>
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search ticker (e.g. DANGCEM)"
              value={searchTicker}
              onChange={(e) => setSearchTicker(e.target.value)}
              className="w-full pl-8.5 pr-3 py-1.5 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {Object.entries(dataQuality)
            .filter(([ticker]) => ticker.includes(searchTicker.toUpperCase()))
            .map(([ticker, q]) => {
              let statusBadge = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400';
              if (q.validationStatus === 'WARNING') statusBadge = 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400';
              if (q.validationStatus === 'INVALID') statusBadge = 'bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400';

              return (
                <div key={ticker} className="p-4 bg-zinc-50 dark:bg-zinc-950/20 border border-zinc-150 dark:border-zinc-850 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-mono text-zinc-800 dark:text-zinc-200">{ticker}</span>
                    <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${statusBadge}`}>
                      {q.validationStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-1 text-[11px] font-mono text-zinc-500">
                    <div>
                      <span className="text-[9.5px] text-zinc-400 block uppercase">PRIMARY SOURCE</span>
                      <span className="text-zinc-700 dark:text-zinc-300 font-bold">{q.source}</span>
                    </div>
                    <div>
                      <span className="text-[9.5px] text-zinc-400 block uppercase">FRESHNESS</span>
                      <span className="text-zinc-700 dark:text-zinc-300">{q.freshnessMinutes} mins ago</span>
                    </div>
                    <div>
                      <span className="text-[9.5px] text-zinc-400 block uppercase">COMPLETENESS</span>
                      <span className="text-zinc-700 dark:text-zinc-300">{q.completenessScore}%</span>
                    </div>
                    <div>
                      <span className="text-[9.5px] text-zinc-400 block uppercase">CONFIDENCE SCORE</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">{q.confidenceScore}%</span>
                    </div>
                  </div>

                  {q.validationMessages.length > 0 && (
                    <div className="pt-2 border-t border-zinc-100 dark:border-zinc-850 text-[10px] font-mono text-amber-600 dark:text-amber-400">
                      {q.validationMessages.map((m, idx) => (
                        <span key={idx} className="block">• {m}</span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>

    </div>
  );
};
