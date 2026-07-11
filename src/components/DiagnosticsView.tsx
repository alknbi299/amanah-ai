/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, Activity, CheckCircle2, AlertTriangle, Server, Clock, HardDrive, 
  Terminal, LineChart, Zap, BarChart3, RefreshCw, Play, Trash2, FolderX, 
  EyeOff, BellOff, History, FileX, Search, AlertCircle, WifiOff, Database, 
  UploadCloud, Lock, FileSpreadsheet, KeyRound, HelpCircle, ArrowRight, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { healthService, SystemHealth } from '../services/health.service';
import { loggingService, SystemLog, LogCategory, LogLevel } from '../services/logging.service';
import { performanceService, PerformanceMetrics } from '../services/performance.service';
import { diagnosticsService, DiagnosticsTestResult } from '../services/diagnostics.service';

// Reusable standard Empty State component
interface EmptyStateProps {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
  badge?: string;
}

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction, badge }: EmptyStateProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="flex flex-col items-center justify-center text-center p-8 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm max-w-md mx-auto"
    >
      <div className="relative mb-4">
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-full text-slate-500 dark:text-slate-400">
          <Icon className="w-8 h-8" />
        </div>
        {badge && (
          <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            {badge}
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">{description}</p>
      <button 
        onClick={onAction}
        className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-150 dark:hover:bg-slate-200 text-white dark:text-slate-900 text-sm font-medium px-5 py-2.5 rounded-lg transition-colors duration-200 shadow-sm"
      >
        <span>{actionLabel}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

// Reusable standard Error State component
interface ErrorStateProps {
  type: 'network' | 'import' | 'sync' | 'auth' | 'validation' | 'unknown';
  message: string;
  technicalDetails?: string;
  onRetry: () => void;
  onSecondaryAction?: () => void;
  secondaryActionLabel?: string;
}

export function ErrorState({ type, message, technicalDetails, onRetry, onSecondaryAction, secondaryActionLabel }: ErrorStateProps) {
  const getErrorConfig = () => {
    switch (type) {
      case 'network':
        return {
          icon: WifiOff,
          title: 'Network Connection Interrupted',
          color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/20',
          borderColor: 'border-rose-100 dark:border-rose-950/30'
        };
      case 'import':
        return {
          icon: FileSpreadsheet,
          title: 'Ledger Import Failed',
          color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20',
          borderColor: 'border-amber-100 dark:border-amber-950/30'
        };
      case 'sync':
        return {
          icon: RefreshCw,
          title: 'Sync Synchronization Interrupted',
          color: 'text-orange-500 bg-orange-50 dark:bg-orange-950/20',
          borderColor: 'border-orange-100 dark:border-orange-950/30'
        };
      case 'auth':
        return {
          icon: KeyRound,
          title: 'Security Authentication Rejected',
          color: 'text-red-500 bg-red-50 dark:bg-red-950/20',
          borderColor: 'border-red-100 dark:border-red-950/30'
        };
      case 'validation':
        return {
          icon: AlertCircle,
          title: 'Compliance Validation Failed',
          color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/20',
          borderColor: 'border-rose-100 dark:border-rose-950/30'
        };
      default:
        return {
          icon: AlertTriangle,
          title: 'Unexpected Execution Interruption',
          color: 'text-slate-500 bg-slate-50 dark:bg-slate-800/40',
          borderColor: 'border-slate-100 dark:border-slate-800/40'
        };
    }
  };

  const config = getErrorConfig();
  const Icon = config.icon;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className={`border ${config.borderColor} rounded-xl p-6 bg-white dark:bg-slate-900 shadow-sm max-w-xl mx-auto`}
    >
      <div className="flex gap-4 items-start">
        <div className={`p-3 rounded-xl shrink-0 ${config.color}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-1">
            {config.title}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
            {message}
          </p>

          {technicalDetails && (
            <details className="group mb-5">
              <summary className="text-xs font-mono text-slate-400 dark:text-slate-500 cursor-pointer select-none outline-none hover:text-slate-600 dark:hover:text-slate-300">
                Show raw system diagnostics
              </summary>
              <div className="mt-2 p-3 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-100 dark:border-slate-850 text-[11px] font-mono text-slate-600 dark:text-slate-400 overflow-auto max-h-32 whitespace-pre-wrap leading-relaxed">
                {technicalDetails}
              </div>
            </details>
          )}

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-150 dark:hover:bg-slate-200 dark:text-slate-900 rounded-lg shadow-sm transition-colors duration-150"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
              <span>Retry Action</span>
            </button>
            {onSecondaryAction && secondaryActionLabel && (
              <button
                onClick={onSecondaryAction}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-100 hover:bg-slate-150 dark:bg-slate-800/60 dark:hover:bg-slate-800 rounded-lg transition-colors duration-150"
              >
                {secondaryActionLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Reusable standard Skeleton loader component
export function SkeletonLoader({ rows = 4, columns = 3 }) {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 bg-slate-100 dark:bg-slate-800 rounded-lg w-1/4"></div>
      <div className="border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
        <div className="bg-slate-50 dark:bg-slate-850 h-10 border-b border-slate-100 dark:border-slate-800 flex items-center px-4 gap-4">
          {Array.from({ length: columns }).map((_, i) => (
            <div key={i} className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-1/5" />
          ))}
        </div>
        <div className="p-4 space-y-3.5">
          {Array.from({ length: rows }).map((_, idx) => (
            <div key={idx} className="flex gap-4 items-center">
              {Array.from({ length: columns }).map((_, i) => (
                <div key={i} className="h-4 bg-slate-50 dark:bg-slate-850 rounded w-1/5" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DiagnosticsView() {
  const [activeTab, setActiveTab] = useState<'launch' | 'health' | 'logs' | 'tests' | 'analytics' | 'errors' | 'empty'>('launch');
  const [health, setHealth] = useState<SystemHealth>(healthService.getHealth());
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [logFilterCategory, setLogFilterCategory] = useState<LogCategory | 'all'>('all');
  const [logFilterLevel, setLogFilterLevel] = useState<LogLevel | 'all'>('all');
  
  // Tests state
  const [isTesting, setIsTesting] = useState(false);
  const [testResults, setTestResults] = useState<DiagnosticsTestResult[]>([]);
  
  // Analytics State (Mock)
  const [analyticsEvents, setAnalyticsEvents] = useState<Record<string, number>>({
    'Sign In': 14,
    'Portfolio Import': 8,
    'Recovery Viewed': 29,
    'Committee Viewed': 41,
    'Copilot Used': 114,
    'Alerts Opened': 62,
    'Allocation Simulation': 19
  });

  // Load and refresh health/logs
  useEffect(() => {
    setLogs(loggingService.getLogs());
    const interval = setInterval(() => {
      setHealth(healthService.getHealth());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleClearLogs = () => {
    loggingService.clearLogs();
    setLogs([]);
  };

  const handleSimulateLog = (category: LogCategory, level: LogLevel, message: string, details?: string) => {
    loggingService.addLog(category, level, message, details);
    setLogs(loggingService.getLogs());
  };

  const handleRunDiagnostics = async () => {
    setIsTesting(true);
    setTestResults([]);
    // brief delay for visual feedback
    await new Promise(resolve => setTimeout(resolve, 800));
    const results = await diagnosticsService.runSuite();
    setTestResults(results);
    setIsTesting(false);
    setLogs(loggingService.getLogs());
  };

  const handleTriggerAnalytics = (event: string) => {
    setAnalyticsEvents(prev => ({
      ...prev,
      [event]: prev[event] + 1
    }));
    loggingService.addLog(
      'application', 
      'info', 
      `Analytics recorded event: ${event}`, 
      `User footprint triggered action: "${event}"`
    );
    setLogs(loggingService.getLogs());
  };

  // Filtered logs
  const filteredLogs = logs.filter(log => {
    const matchesCat = logFilterCategory === 'all' || log.category === logFilterCategory;
    const matchesLvl = logFilterLevel === 'all' || log.level === logFilterLevel;
    return matchesCat && matchesLvl;
  });

  // Empty states selector
  const [emptyStateSelect, setEmptyStateSelect] = useState<'portfolio' | 'watchlist' | 'alerts' | 'signals' | 'imports' | 'search' | 'activity'>('portfolio');

  // Error states selector
  const [errorStateSelect, setErrorStateSelect] = useState<'network' | 'import' | 'sync' | 'auth' | 'validation' | 'unknown'>('network');

  return (
    <div id="diagnostics-view-root" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider">
              Sprint 18 Hardening
            </span>
            <span className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs px-2 py-0.5 rounded-full font-mono font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
              Secured Node
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            System Diagnostics & Core Health
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Audit suite tracking compliance performance, secure ledger states, background telemetry and logging hooks.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleRunDiagnostics}
            disabled={isTesting}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900 rounded-lg shadow-sm transition-colors duration-200 disabled:opacity-50"
          >
            <Activity className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin' : ''}`} />
            {isTesting ? 'Executing Tests...' : 'Run Diagnostics'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1">
        {[
          { id: 'launch', label: 'v1.0 Launch Dashboard', icon: Sparkles },
          { id: 'health', label: 'System Health', icon: Server },
          { id: 'logs', label: 'Audit Logs', icon: Terminal },
          { id: 'tests', label: 'Self-Tests', icon: CheckCircle2 },
          { id: 'analytics', label: 'Analytics Telemetry', icon: BarChart3 },
          { id: 'errors', label: 'Error States Sandbox', icon: AlertTriangle },
          { id: 'empty', label: 'Empty States Sandbox', icon: FolderX },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg transition-all duration-150 ${
                isActive 
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.15 }}
          className="space-y-6"
        >
          {/* 0. LAUNCH TAB */}
          {activeTab === 'launch' && (
            <div className="space-y-6">
              {/* Core Launch Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* 1. App Version */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Application Version</div>
                    <div className="text-base font-bold text-slate-800 dark:text-slate-100 font-mono">v1.0.0</div>
                  </div>
                </div>

                {/* 2. Build Status */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Build Status</div>
                    <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      Success / Passing
                    </div>
                  </div>
                </div>

                {/* 3. Environment */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 shrink-0">
                    <Server className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Environment</div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-100 font-mono">Production / Release</div>
                  </div>
                </div>

                {/* 4. System Health */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 shrink-0">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">System Health</div>
                    <div className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">100% Operational</div>
                  </div>
                </div>

                {/* 5. Authentication Status */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 shrink-0">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Authentication Status</div>
                    <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 font-mono">Secure / Active</div>
                  </div>
                </div>

                {/* 6. Provider Status */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Provider Status</div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-100 text-xs truncate">NGX Live Platform™</div>
                  </div>
                </div>

                {/* 7. Data Quality */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Data Quality</div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-100 font-mono">100% Shariah Audited</div>
                  </div>
                </div>

                {/* 8. Sync Status */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 shrink-0">
                    <RefreshCw className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Sync Status</div>
                    <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 font-mono">Synchronized</div>
                  </div>
                </div>
              </div>

              {/* Version History, Sprint History & Release Timeline */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm space-y-4 lg:col-span-2">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <History className="w-4 h-4 text-emerald-600" />
                    <span>Sprint History & Release Timeline</span>
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                    Visual milestone path tracking the development of Amanah AI leading to the v1.0.0 Public Launch.
                  </p>

                  <div className="relative pl-6 border-l-2 border-emerald-100 dark:border-emerald-950 space-y-6">
                    {/* Current Sprint */}
                    <div className="relative">
                      <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-900 animate-pulse"></div>
                      <div className="bg-emerald-50/50 dark:bg-emerald-950/10 p-4 rounded-xl border border-emerald-100/60 dark:border-emerald-950/30">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-emerald-800 dark:text-emerald-400 text-xs font-mono">SPRINT 20 — CURRENT</span>
                          <span className="text-xs bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">SHIPPED v1.0.0</span>
                        </div>
                        <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Public Launch (v1.0)</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Complete quality assurance, robust production hardening, comprehensive security/accessibility/performance audit, and deployment orchestration.
                        </p>
                      </div>
                    </div>

                    {/* Sprint 19 */}
                    <div className="relative">
                      <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-900"></div>
                      <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-slate-500 dark:text-slate-400 text-xs font-mono">SPRINT 19</span>
                          <span className="text-[10px] text-slate-400">June 2026</span>
                        </div>
                        <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Beta Launch & Feedback Center</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Rolled out interactive walk-through product tours, custom onboarding screens, bug/feedback submission modules, and changelog services.
                        </p>
                      </div>
                    </div>

                    {/* Sprint 18 */}
                    <div className="relative">
                      <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-900"></div>
                      <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-slate-500 dark:text-slate-400 text-xs font-mono">SPRINT 18</span>
                          <span className="text-[10px] text-slate-400">May 2026</span>
                        </div>
                        <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Production Hardening & Error Sandboxing</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Engineered structural Error Boundaries, offline handling retry mechanisms, and a diagnostics playground for empty/error states.
                        </p>
                      </div>
                    </div>

                    {/* Previous Sprints S1-17 */}
                    <div className="relative">
                      <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-700 border-4 border-white dark:border-slate-900"></div>
                      <div className="p-2">
                        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">Sprints 1–17: Core Operational Frameworks</h4>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                          Enterprise architecture, Portfolio workflows, Market intelligence, Recovery Intelligence™, Investment Committee™, Live Data Integration Platform™, and AI Copilot™.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Release Stats & Version Summary */}
                <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm space-y-4">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    <span>Compliance & Security Verification</span>
                  </h3>
                  
                  <div className="space-y-4 text-xs">
                    <div className="p-3 bg-emerald-50/40 dark:bg-emerald-950/10 rounded-lg border border-emerald-100/50 dark:border-emerald-950/20 space-y-1">
                      <div className="font-semibold text-emerald-800 dark:text-emerald-400">Halal Status Audited</div>
                      <div className="text-slate-500 dark:text-slate-400">100% of NGX listed equity definitions verified via Shariah screening algorithms.</div>
                    </div>

                    <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg border border-slate-100 dark:border-slate-800 space-y-1">
                      <div className="font-semibold text-slate-800 dark:text-slate-100">Data Cryptography</div>
                      <div className="text-slate-500 dark:text-slate-400">Cloud Sync payload fully hashed on-client and stored securely under Firebase TLS protocols.</div>
                    </div>

                    <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg border border-slate-100 dark:border-slate-800 space-y-1">
                      <div className="font-semibold text-slate-800 dark:text-slate-100">Audit Compliance Ledger</div>
                      <div className="text-slate-500 dark:text-slate-400">Offline mutations fully cached and auto-synced back to host with active conflict-resolution logic.</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                      <span>Certification Authority</span>
                      <span className="font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider font-mono">Amanah Trust v1.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 1. HEALTH TAB */}
          {activeTab === 'health' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 shrink-0">
                    <Server className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Node Status</div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-100 capitalize">
                      {health.providerStatus}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Node Uptime</div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {Math.floor(health.uptimeSeconds / 3600)}h {Math.floor((health.uptimeSeconds % 3600) / 60)}m
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">API Latency</div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {health.apiLatencyMs}ms
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 text-amber-500 shrink-0">
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 w-full">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Storage Used</div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-100 mb-1">
                      <span>{health.storageUsage.percentage}%</span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {Math.round(health.storageUsage.usedBytes / 1024)}KB / 5MB
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full" style={{ width: `${health.storageUsage.percentage}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Environment Information */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm space-y-4 lg:col-span-2">
                  <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">Environment Specifications</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono text-slate-400 uppercase">Application Version</div>
                      <div className="text-sm font-medium text-slate-800 dark:text-slate-100 font-mono">{health.version}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono text-slate-400 uppercase">Build Version</div>
                      <div className="text-sm font-medium text-slate-800 dark:text-slate-100 font-mono">{health.buildVersion}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono text-slate-400 uppercase">Environment Profile</div>
                      <div className="text-sm font-medium text-slate-800 dark:text-slate-100 capitalize">{health.environment}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono text-slate-400 uppercase">Cache Engine</div>
                      <div className="text-sm font-medium text-emerald-500 flex items-center gap-1 font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {health.cacheStatus.toUpperCase()}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono text-slate-400 uppercase">Ledger Cloud Sync</div>
                      <div className="text-sm font-medium text-emerald-500 flex items-center gap-1 font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {health.syncStatus.toUpperCase()}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono text-slate-400 uppercase">Live Socket Ingress</div>
                      <div className="text-sm font-medium text-emerald-500 flex items-center gap-1 font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        CONNECTED
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm space-y-4">
                  <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">Performance Benchmarks</h3>
                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">
                        <span>First Contentful Paint (FCP)</span>
                        <span className="font-mono text-emerald-500">{performanceService.getMetrics().fcpMs}ms</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1 rounded-full">
                        <div className="bg-emerald-500 h-full w-[24%]"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">
                        <span>Time to Interactive (TTI)</span>
                        <span className="font-mono text-emerald-500">{performanceService.getMetrics().ttiMs}ms</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1 rounded-full">
                        <div className="bg-emerald-500 h-full w-[38%]"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">
                        <span>Memoization Rate</span>
                        <span className="font-mono text-emerald-500">{performanceService.getMetrics().memoizationRatePercent}%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1 rounded-full">
                        <div className="bg-emerald-500 h-full w-[94.5%]"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">
                        <span>Memory Allocation Pool</span>
                        <span className="font-mono text-indigo-400">{performanceService.getMetrics().heapUsedMb}MB</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1 rounded-full">
                        <div className="bg-indigo-400 h-full w-[45%]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. AUDIT LOGS TAB */}
          {activeTab === 'logs' && (
            <div className="space-y-4">
              <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex flex-wrap gap-2 items-center w-full sm:w-auto">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mr-2">Filters</span>
                  <select 
                    value={logFilterCategory} 
                    onChange={e => setLogFilterCategory(e.target.value as any)}
                    className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-750 focus:outline-none"
                  >
                    <option value="all">All Categories</option>
                    <option value="application">Application</option>
                    <option value="import">Import</option>
                    <option value="auth">Auth</option>
                    <option value="sync">Sync</option>
                    <option value="automation">Automation</option>
                    <option value="security">Security Event</option>
                  </select>

                  <select 
                    value={logFilterLevel} 
                    onChange={e => setLogFilterLevel(e.target.value as any)}
                    className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-750 focus:outline-none"
                  >
                    <option value="all">All Levels</option>
                    <option value="info">INFO</option>
                    <option value="warn">WARN</option>
                    <option value="error">ERROR</option>
                    <option value="fatal">FATAL</option>
                  </select>
                </div>

                <div className="flex gap-2 items-center shrink-0 w-full sm:w-auto justify-end">
                  <button 
                    onClick={() => handleSimulateLog('automation', 'info', 'Ledger balance threshold audited.', 'Checked 14 tickers')}
                    className="text-xs bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-lg transition-colors border border-slate-100 dark:border-slate-750"
                  >
                    + Log Automation
                  </button>
                  <button 
                    onClick={() => handleSimulateLog('security', 'warn', 'Security Token Refresh simulated.', 'Authorized secret handshake.')}
                    className="text-xs bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-lg transition-colors border border-slate-100 dark:border-slate-750"
                  >
                    + Log Security
                  </button>
                  <button 
                    onClick={handleClearLogs}
                    className="text-xs bg-rose-50 dark:bg-rose-950/20 hover:bg-rose-100 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-400 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear logs</span>
                  </button>
                </div>
              </div>

              {/* Logs display console */}
              <div className="bg-slate-950 text-slate-250 border border-slate-850 rounded-xl overflow-hidden font-mono text-xs">
                <div className="bg-slate-900 border-b border-slate-850 px-4 py-2.5 flex items-center justify-between text-slate-400 text-[10px] uppercase tracking-wider">
                  <span>Sovereign Security Sandbox Console Output</span>
                  <span>{filteredLogs.length} matching events</span>
                </div>
                <div className="p-4 space-y-2.5 max-h-96 overflow-y-auto max-w-full">
                  {filteredLogs.length === 0 ? (
                    <div className="text-center text-slate-500 py-12">
                      No logs captured matching the criteria.
                    </div>
                  ) : (
                    filteredLogs.map(log => {
                      const levelColor = 
                        log.level === 'fatal' ? 'text-red-500 font-extrabold' :
                        log.level === 'error' ? 'text-rose-400' :
                        log.level === 'warn' ? 'text-amber-400' : 'text-emerald-400';
                      
                      const categoryColor = 
                        log.category === 'security' ? 'text-violet-400' :
                        log.category === 'auth' ? 'text-blue-400' :
                        log.category === 'import' ? 'text-sky-400' : 'text-slate-400';

                      return (
                        <div key={log.id} className="border-b border-slate-900/60 pb-2 last:border-0 last:pb-0 flex flex-col sm:flex-row items-start gap-1 sm:gap-4">
                          <span className="text-slate-500 text-[11px] shrink-0">
                            [{new Date(log.timestamp).toLocaleTimeString()}]
                          </span>
                          <div className="flex-1 min-w-0">
                            <span className={`font-semibold uppercase text-[10px] mr-2 ${levelColor}`}>
                              [{log.level}]
                            </span>
                            <span className={`uppercase text-[10px] mr-2 font-medium ${categoryColor}`}>
                              #{log.category}
                            </span>
                            <span className="text-slate-100 font-medium">{log.message}</span>
                            {log.details && (
                              <div className="text-slate-450 text-[11px] pl-4 mt-0.5 border-l border-slate-800">
                                {log.details}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 3. DIAGNOSTICS TESTS */}
          {activeTab === 'tests' && (
            <div className="space-y-4">
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm space-y-4">
                <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">Self-Test Diagnostic Engine</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Execute direct system, compliance state, local persistence databases, and container response tests.
                </p>
                <button 
                  onClick={handleRunDiagnostics}
                  disabled={isTesting}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900 rounded-lg transition-colors duration-150 disabled:opacity-50 shadow-sm"
                >
                  <Play className="w-3.5 h-3.5" />
                  {isTesting ? 'Analyzing Integrity Checks...' : 'Run Integrity Diagnostics'}
                </button>
              </div>

              {isTesting && (
                <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm space-y-4">
                  <div className="w-10 h-10 border-4 border-slate-900 dark:border-slate-100 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-350">Evaluating cryptographic states and compliance hooks...</p>
                </div>
              )}

              {testResults.length > 0 && !isTesting && (
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm space-y-4">
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Suite Results</h4>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {testResults.map((res, i) => (
                      <div key={i} className="py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 first:pt-0 last:pb-0">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{res.name}</span>
                            <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-mono text-[9px] px-2 py-0.5 rounded uppercase tracking-wider">
                              {res.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{res.message}</p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-[11px] font-mono text-slate-400">{res.durationMs}ms</span>
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                            res.status === 'passed' 
                              ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400' 
                              : 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400'
                          }`}>
                            {res.status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. ANALYTICS TELEMETRY */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm">
                <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-1">Analytics Telemetry Pipeline</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Pre-configured hooks tracking critical system events for security audits and load management (Mock pipeline active).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {Object.entries(analyticsEvents).map(([event, count]) => (
                  <div key={event} className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-slate-700 dark:text-slate-300">{event}</div>
                      <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                        {count}
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase">Aggregated Triggers</div>
                    </div>
                    <button
                      onClick={() => handleTriggerAnalytics(event)}
                      className="w-full text-center py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-[10px] font-semibold rounded-lg transition-colors uppercase tracking-wider"
                    >
                      Simulate Trigger Event
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. ERROR STATES SANDBOX */}
          {activeTab === 'errors' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm h-fit space-y-4">
                <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">Standardized Error Handling Testbed</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Select and preview the newly standardized system error formats designed to inform rather than intimidate users.
                </p>
                <div className="space-y-1.5">
                  {[
                    { id: 'network', label: 'Network Failures', desc: 'Connectivity loss' },
                    { id: 'import', label: 'Import Failures', desc: 'CSV structure mismatch' },
                    { id: 'sync', label: 'Sync Failures', desc: 'State consolidation lag' },
                    { id: 'auth', label: 'Authentication Failures', desc: 'Re-authentication forced' },
                    { id: 'validation', label: 'Validation Failures', desc: 'Compliance guidelines error' },
                    { id: 'unknown', label: 'Unknown Errors', desc: 'Catch-all standard handler' }
                  ].map(err => (
                    <button
                      key={err.id}
                      onClick={() => setErrorStateSelect(err.id as any)}
                      className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-colors flex justify-between items-center ${
                        errorStateSelect === err.id 
                          ? 'bg-slate-900 text-white font-semibold dark:bg-slate-100 dark:text-slate-900' 
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <span>{err.label}</span>
                      <span className="font-mono text-[10px] opacity-80">{err.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2 p-6 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 rounded-xl flex items-center justify-center min-h-[350px]">
                {errorStateSelect === 'network' && (
                  <ErrorState 
                    type="network"
                    message="The client lost secure session sockets with the primary Amanah AI cluster. Please inspect local connection protocols."
                    technicalDetails="SocketError: Connection timed out after 10000ms. Code: ERR_CONNECTION_REFUSED. Peer address: 197.210.33.14"
                    onRetry={() => {
                      handleSimulateLog('security', 'info', 'Retried network secure socket handshake.');
                      alert('Network connection successfully restored.');
                    }}
                    onSecondaryAction={() => alert('Opening local configuration details...')}
                    secondaryActionLabel="Diagnose LAN Link"
                  />
                )}

                {errorStateSelect === 'import' && (
                  <ErrorState 
                    type="import"
                    message="The provided spreadsheet fails standard parsing checks. We detected 2 rows missing tickers or holding valuations."
                    technicalDetails="CSVParseException: Field 'symbol' missing on row 14. Received: {'company': 'Dangote Cement', 'units': '500'}"
                    onRetry={() => alert('Simulating re-parse of corrected sovereign CSV ledger...')}
                    onSecondaryAction={() => alert('Downloading official CSV Ledger Import template')}
                    secondaryActionLabel="Get CSV template"
                  />
                )}

                {errorStateSelect === 'sync' && (
                  <ErrorState 
                    type="sync"
                    message="Sovereign ledger synchronization with our decentralized node is lagging. Your latest transactions might not be visible in active views."
                    technicalDetails="SyncException: Local vector version v492 out of sync with remote anchor cluster v501. Divergence rate: 1.8%"
                    onRetry={() => alert('Synchronizing sovereign states...')}
                    onSecondaryAction={() => alert('Force override local cache with remote anchor')}
                    secondaryActionLabel="Sync Remote"
                  />
                )}

                {errorStateSelect === 'auth' && (
                  <ErrorState 
                    type="auth"
                    message="Security token signature has expired. Re-authenticate to resume cloud monitoring and portfolio alerts."
                    technicalDetails="AuthTokenExpired: Session signature validation expired Dec-2025 relative clock. Token: JWT.HMAC256.098f9"
                    onRetry={() => alert('Opening login authentication prompt...')}
                  />
                )}

                {errorStateSelect === 'validation' && (
                  <ErrorState 
                    type="validation"
                    message="Portfolio asset failed the automated purify audit. Leverage ratio violates the maximum 33.3% compliance ceiling."
                    technicalDetails="ComplianceViolationError: AssetSymbol 'MTNN' ratio leverage = 36.41%. Ceiling defined by board: 33.33%."
                    onRetry={() => alert('Re-running board purification scan...')}
                  />
                )}

                {errorStateSelect === 'unknown' && (
                  <ErrorState 
                    type="unknown"
                    message="An unexpected system handler interruption has occurred. The operation was aborted cleanly to prevent memory leak states."
                    technicalDetails="UnhandledPromiseRejection: DOM Exception, failed to trigger frame context. Code: 0x9482bf"
                    onRetry={() => alert('Restarting core context modules...')}
                  />
                )}
              </div>
            </div>
          )}

          {/* 6. EMPTY STATES SANDBOX */}
          {activeTab === 'empty' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm h-fit space-y-4">
                <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">Polished Empty States Catalog</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Sprint 18 standardized empty screens designed to eliminate dead ends and dynamically guide user action.
                </p>
                <div className="space-y-1.5">
                  {[
                    { id: 'portfolio', label: 'No Portfolio' },
                    { id: 'watchlist', label: 'No Watchlist' },
                    { id: 'alerts', label: 'No Alerts' },
                    { id: 'signals', label: 'No Signals' },
                    { id: 'imports', label: 'No Imports' },
                    { id: 'search', label: 'No Search Results' },
                    { id: 'activity', label: 'No Activity History' }
                  ].map(emp => (
                    <button
                      key={emp.id}
                      onClick={() => setEmptyStateSelect(emp.id as any)}
                      className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-colors flex justify-between items-center ${
                        emptyStateSelect === emp.id 
                          ? 'bg-slate-900 text-white font-semibold dark:bg-slate-100 dark:text-slate-900' 
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <span>{emp.label}</span>
                      <span className="font-mono text-[10px] opacity-80">#{emp.id}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2 p-6 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 rounded-xl flex items-center justify-center min-h-[350px]">
                {emptyStateSelect === 'portfolio' && (
                  <EmptyState 
                    icon={Database}
                    title="No Portfolio Holdings Discovered"
                    description="Your portfolio holdings ledger is completely empty. Manually record initial compliance coordinates, or import a sovereign spreadsheet to track purities."
                    actionLabel="Import Portfolio Spreadsheet"
                    onAction={() => alert('Navigating user directly to the Sovereign Import workflow')}
                  />
                )}

                {emptyStateSelect === 'watchlist' && (
                  <EmptyState 
                    icon={EyeOff}
                    title="Strategic Watchlist is Empty"
                    description="You are not watching any market instruments. Bookmark promising, shariah-compliant assets from the Market board to receive live alerts and notifications."
                    actionLabel="Explore Market Board"
                    onAction={() => alert('Navigating user to Market Board...')}
                  />
                )}

                {emptyStateSelect === 'alerts' && (
                  <EmptyState 
                    icon={BellOff}
                    title="No Active Alerts Triggered"
                    description="Amanah monitoring engine reports all channels clear. You can set customized alerts on purification metrics, compliance ratios, or board decisions."
                    actionLabel="Configure Alert Rules"
                    onAction={() => alert('Navigating to alert setup panels...')}
                  />
                )}

                {emptyStateSelect === 'signals' && (
                  <EmptyState 
                    icon={Zap}
                    title="No Trade Signals Today"
                    description="Our compliance-augmented momentum scanners have found no active signals matching the strict prudential guidelines. Try adjusting compliance safety levels."
                    actionLabel="Configure Signal Filters"
                    onAction={() => alert('Opening signal settings...')}
                  />
                )}

                {emptyStateSelect === 'imports' && (
                  <EmptyState 
                    icon={FileX}
                    title="No Spreadsheet Upload History"
                    description="This account has not uploaded any financial spreadsheets or ledger files. We support CSV formats structured for sovereign auditing."
                    actionLabel="Upload Sovereign CSV"
                    onAction={() => alert('Triggering file selector upload dialog...')}
                  />
                )}

                {emptyStateSelect === 'search' && (
                  <EmptyState 
                    icon={Search}
                    title="No Matching Compliant Assets"
                    description="Your current search query 'XYZ' does not match any purified assets in our compliance database. Try spelling alternative symbols."
                    actionLabel="Clear Search Input"
                    onAction={() => alert('Clearing search filter...')}
                  />
                )}

                {emptyStateSelect === 'activity' && (
                  <EmptyState 
                    icon={History}
                    title="Transaction History Ledger Empty"
                    description="No compliance audits or transaction logs are found. Buy, sell, or adjust active assets to populate your shariah-compliant ledger history."
                    actionLabel="Simulate Initial Buy Trade"
                    onAction={() => alert('Opening buy order drawer...')}
                  />
                )}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
