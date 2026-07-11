/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useAutomationStore } from '../store/automationStore';
import { 
  Bell, ShieldAlert, AlertCircle, CheckCircle2, Info, Settings, 
  ToggleLeft, ToggleRight, Sparkles, BrainCircuit, Activity, BarChart2,
  ListFilter, Calendar, BookOpen, User, RefreshCw, Layers, CheckSquare,
  AlertTriangle, Play, HelpCircle, Archive, Trash2, Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AlertDetailsView from './AlertDetailsView';
import { AlertType, AlertSeverity, AlertPriority } from '../types';

export default function AlertCenterView() {
  const {
    alerts,
    rules,
    preferences,
    dailyDigests,
    weeklyReviews,
    stats,
    selectedAlert,
    activeTab,
    alertFilter,
    loadAll,
    setSelectedAlert,
    setActiveTab,
    setAlertFilter,
    markAsRead,
    markAllAsRead,
    deleteAlert,
    triggerMockEvent,
    toggleRule,
    resetAllRules,
    updatePreferences,
    generateNewDaily,
    generateNewWeekly
  } = useAutomationStore();

  const [simulationType, setSimulationType] = useState<string>('recovery');
  const [isSimulating, setIsSimulating] = useState(false);

  // Load state on mount
  useEffect(() => {
    loadAll();
  }, [loadAll]);

  // Handler to simulate an incoming high-value intelligence event
  const handleSimulateEvent = async () => {
    setIsSimulating(true);
    let payload: {
      holding: string;
      title: string;
      summary: string;
      explanation: string;
      recommendation: string;
      supportingEvidence: string;
      severity: AlertSeverity;
      priority: AlertPriority;
    } = {
      holding: 'MTNN',
      title: 'MTN Nigeria Debt compliance audit alert',
      summary: 'Audited leverage ratios for MTN Nigeria moved closer to the 33% debt limits ceiling.',
      explanation: 'MTNN short term credit lines expanded to fund infrastructure deployment. Shariah board is auditing total non-compliant debt elements.',
      recommendation: 'Pause further buying. Maintain existing capital allocations under daily audit.',
      supportingEvidence: 'Q2 Audit, leverage compliance buffer at 29.5% relative to market cap (Threshold: 33%).',
      severity: 'warning',
      priority: 'high'
    };

    if (simulationType === 'committee') {
      payload = {
        holding: 'JAIZBANK',
        title: 'Shariah Investment Board Verdict: STRONG BUY',
        summary: 'Committee raised Jaiz Bank conviction to "Strong Buy" following successful micro-credit rollouts.',
        explanation: 'Excellent purification rating combined with high tier-1 capitalization ratios positions Jaiz Bank as a premium compounder.',
        recommendation: 'Allocate up to 10% of portfolio reserves over the next 15 days.',
        supportingEvidence: 'Board Resolution Dec-098, Purification Ratio: 0.00% (Fully Purified at Source).',
        severity: 'success',
        priority: 'high'
      };
    } else if (simulationType === 'risk') {
      payload = {
        holding: 'BUAFOODS',
        title: 'Sector Over-Concentration Warning',
        summary: 'Consumer staples exposure surpassed default tolerance risk threshold (35%).',
        explanation: 'Due to stock price momentum, food & agricultural holdings represent 36.8% of aggregate portfolio weight.',
        recommendation: 'Rebalance 1.8% of BUAFOODS exposure to cash reserve notes.',
        supportingEvidence: 'Active concentration matrices calculated on July 6, 2026.',
        severity: 'warning',
        priority: 'medium'
      };
    } else if (simulationType === 'dividend') {
      payload = {
        holding: 'DANGCEM',
        title: 'Dangote Cement Dividend Purification Declared',
        summary: 'Purified dividend payout of ₦30.00 declared with certified 2.10% purification ratio.',
        explanation: 'Auditors require 2.10% of total dividend distributions to be donated to charities to retain fully compliant returns.',
        recommendation: 'Set aside ₦630.00 per 1,000 held shares for approved local community projects.',
        supportingEvidence: 'Dangote Cement Audited Annual Purifying Ratio Schedule.',
        severity: 'success',
        priority: 'medium'
      };
    } else if (simulationType === 'data_quality') {
      payload = {
        holding: 'GENERAL',
        title: 'Sovereign Feeds Latency Warning',
        summary: 'Primary market provider feed experienced momentary ingestion lags.',
        explanation: 'Data Quality Engine isolated a 45-second latency variation on live price quotes.',
        recommendation: 'Use limit-orders for any execution during active warning.',
        supportingEvidence: 'Provider Socket Latency: 4200ms (Max target: 500ms).',
        severity: 'info',
        priority: 'low'
      };
    }

    await triggerMockEvent(simulationType, payload);
    setTimeout(() => {
      setIsSimulating(false);
    }, 600);
  };

  // Filtered alerts
  const filteredAlerts = alerts.filter(alert => {
    if (alertFilter === 'unread') return !alert.readStatus;
    if (alertFilter === 'critical') return alert.priority === 'critical';
    if (alertFilter === 'portfolio') return alert.type === 'portfolio' || alert.type === 'recovery' || alert.type === 'risk';
    if (alertFilter === 'watchlist') return alert.type === 'signal';
    if (alertFilter === 'archived') return alert.readStatus;
    return true; // 'all'
  });

  const getAlertSeverityBadge = (severity: AlertSeverity) => {
    switch (severity) {
      case 'critical':
        return 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400 border-rose-200/20';
      case 'warning':
        return 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 border-amber-200/20';
      case 'success':
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 border-emerald-200/20';
      default:
        return 'bg-zinc-50 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 border-zinc-200/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Premium Sovereign Banner Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-150 dark:border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-emerald-600" />
            <h1 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white font-display">
              Intelligence Alerts & Automation
            </h1>
          </div>
          <p className="text-[11px] text-zinc-400 mt-1">
            Real-time ethical risk checks, purification updates, and Shariah board decision monitoring.
          </p>
        </div>

        {/* Rapid Test Bench simulator */}
        <div className="flex items-center gap-2 p-2 bg-zinc-50 dark:bg-zinc-850/50 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider pl-1 font-mono">Simulate:</span>
          <select
            value={simulationType}
            onChange={(e) => setSimulationType(e.target.value)}
            className="text-[10px] font-medium bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg py-1 px-2 text-zinc-700 dark:text-zinc-300 outline-none cursor-pointer"
          >
            <option value="recovery">Recovery Shift (MTNN)</option>
            <option value="committee">Committee Change (JAIZ)</option>
            <option value="risk">Portfolio Concentration (BUA)</option>
            <option value="dividend">Dividend Purification (DANGCEM)</option>
            <option value="data_quality">Data Feed Delay (GENERAL)</option>
          </select>
          <button
            onClick={handleSimulateEvent}
            disabled={isSimulating}
            className="flex items-center gap-1 px-3 py-1 bg-emerald-650 hover:bg-emerald-600 text-white rounded-lg text-[10px] font-bold cursor-pointer disabled:opacity-50 transition-colors"
          >
            <Play className="w-3 h-3 fill-white" />
            {isSimulating ? 'Triggering...' : 'Trigger'}
          </button>
        </div>
      </div>

      {/* Main navigation tabs */}
      <div className="flex flex-wrap gap-1 border-b border-zinc-100 dark:border-zinc-800/60 pb-1">
        <button
          onClick={() => setActiveTab('alerts')}
          className={`px-4 py-2 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'alerts'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-zinc-450 hover:text-zinc-800 dark:hover:text-white'
          }`}
        >
          <Bell className="w-4 h-4" />
          Alert Center
          {alerts.filter(a => !a.readStatus).length > 0 && (
            <span className="ml-1 bg-rose-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">
              {alerts.filter(a => !a.readStatus).length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('rules')}
          className={`px-4 py-2 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'rules'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-zinc-450 hover:text-zinc-800 dark:hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          Automation Rules
        </button>

        <button
          onClick={() => setActiveTab('digest')}
          className={`px-4 py-2 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'digest'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-zinc-450 hover:text-zinc-800 dark:hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Digest & Reviews
        </button>

        <button
          onClick={() => setActiveTab('monitoring')}
          className={`px-4 py-2 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'monitoring'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-zinc-450 hover:text-zinc-800 dark:hover:text-white'
          }`}
        >
          <Activity className="w-4 h-4" />
          Monitoring Dashboard
        </button>

        <button
          onClick={() => setActiveTab('preferences')}
          className={`px-4 py-2 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'preferences'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-zinc-450 hover:text-zinc-800 dark:hover:text-white'
          }`}
        >
          <Settings className="w-4 h-4" />
          Preferences
        </button>
      </div>

      {/* VIEWPORT CONTROLLER */}
      <div>
        <AnimatePresence mode="wait">
          {activeTab === 'alerts' && (
            <motion.div
              key="alerts-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Sidebar filter list */}
              <div className="lg:col-span-3 space-y-2">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block px-2">Filters</span>
                <div className="space-y-1">
                  {[
                    { id: 'all', label: 'All Alerts', icon: <Bell className="w-4 h-4" /> },
                    { id: 'unread', label: 'Unread Alerts', icon: <Clock className="w-4 h-4" /> },
                    { id: 'critical', label: 'Critical Only', icon: <ShieldAlert className="w-4 h-4 text-rose-500" /> },
                    { id: 'portfolio', label: 'Portfolio Events', icon: <BarChart2 className="w-4 h-4" /> },
                    { id: 'watchlist', label: 'Signals Watchlist', icon: <Sparkles className="w-4 h-4" /> },
                    { id: 'archived', label: 'Archived History', icon: <Archive className="w-4 h-4" /> }
                  ].map(f => (
                    <button
                      key={f.id}
                      onClick={() => setAlertFilter(f.id as any)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                        alertFilter === f.id
                          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-500/10'
                          : 'hover:bg-zinc-50 dark:hover:bg-zinc-850/30 text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {f.icon}
                        <span>{f.label}</span>
                      </div>
                      {f.id === 'unread' && alerts.filter(a => !a.readStatus).length > 0 && (
                        <span className="bg-rose-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                          {alerts.filter(a => !a.readStatus).length}
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <button
                    onClick={markAllAsRead}
                    className="w-full py-2.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-850/30 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-850 text-zinc-700 dark:text-zinc-300 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Mark All Read
                  </button>
                </div>
              </div>

              {/* Master-detail list of alerts */}
              <div className="lg:col-span-9 space-y-6">
                {selectedAlert ? (
                  <AlertDetailsView
                    alert={selectedAlert}
                    onClose={() => setSelectedAlert(null)}
                    onMarkRead={(id) => markAsRead(id)}
                    onDelete={(id) => deleteAlert(id)}
                  />
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[10px] font-bold text-zinc-450 uppercase tracking-wider">
                        {filteredAlerts.length} Events Logged
                      </span>
                    </div>

                    {filteredAlerts.length === 0 ? (
                      <div className="p-12 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
                        <Bell className="w-8 h-8 mx-auto text-zinc-300 dark:text-zinc-700 mb-2.5" />
                        <h3 className="text-xs font-bold text-zinc-700 dark:text-zinc-300">No matching events</h3>
                        <p className="text-[10px] text-zinc-450 mt-1 max-w-xs mx-auto">
                          Use the "Simulate" tools above to immediately inject custom compliance alerts.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {filteredAlerts.map(alert => (
                          <div
                            key={alert.id}
                            onClick={() => setSelectedAlert(alert)}
                            className={`p-4 bg-white dark:bg-zinc-900 border rounded-xl hover:border-emerald-500/20 transition-all cursor-pointer flex items-start gap-3.5 relative overflow-hidden ${
                              alert.readStatus 
                                ? 'border-zinc-150 dark:border-zinc-800 opacity-75' 
                                : 'border-zinc-200 dark:border-zinc-700/80 shadow-xs'
                            }`}
                          >
                            {!alert.readStatus && (
                              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-600" />
                            )}

                            <div className="shrink-0 mt-1">
                              {alert.severity === 'critical' ? (
                                <ShieldAlert className="w-4 h-4 text-rose-500" />
                              ) : alert.severity === 'warning' ? (
                                <AlertCircle className="w-4 h-4 text-amber-500" />
                              ) : alert.severity === 'success' ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              ) : (
                                <Info className="w-4 h-4 text-blue-500" />
                              )}
                            </div>

                            <div className="flex-1 space-y-1.5 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <h3 className="text-xs font-bold text-zinc-950 dark:text-white truncate">
                                  {alert.title}
                                </h3>
                                <span className="text-[9px] text-zinc-400 font-mono shrink-0">
                                  {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>

                              <p className="text-[11px] text-zinc-400 leading-relaxed line-clamp-2">
                                {alert.summary}
                              </p>

                              <div className="flex items-center gap-2 pt-1">
                                <span className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase border ${getAlertSeverityBadge(alert.severity)}`}>
                                  {alert.severity}
                                </span>
                                <span className="text-[9px] text-zinc-400 font-mono">
                                  Confidence: {alert.confidence}%
                                </span>
                                {alert.relatedHolding && (
                                  <span className="text-[9px] text-zinc-450 font-mono bg-zinc-50 dark:bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-100 dark:border-zinc-750">
                                    {alert.relatedHolding}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'rules' && (
            <motion.div
              key="rules-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center pb-2">
                <div>
                  <h2 className="text-sm font-bold text-zinc-900 dark:text-white font-display">Rule & Event Engine Config</h2>
                  <p className="text-[10px] text-zinc-450">Enable or disable automatic triggers. Active filters check against the latest market events.</p>
                </div>
                <button
                  onClick={resetAllRules}
                  className="px-3 py-1.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-750 border border-zinc-200 dark:border-zinc-700 rounded-lg text-[10px] font-bold text-zinc-600 dark:text-zinc-300 cursor-pointer"
                >
                  Reset Defaults
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rules.map(rule => (
                  <div
                    key={rule.id}
                    className="p-5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl flex items-start justify-between gap-4 shadow-2xs"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${rule.enabled ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-300'}`} />
                        <h3 className="text-xs font-bold text-zinc-950 dark:text-white">{rule.name}</h3>
                      </div>
                      <p className="text-[10px] text-zinc-450 leading-relaxed">{rule.description}</p>
                      
                      <div className="flex items-center gap-2 pt-1 text-[9px] text-zinc-400 font-mono">
                        <span>Triggers: <strong className="text-zinc-700 dark:text-zinc-300">{rule.triggerCount}</strong></span>
                        {rule.lastTriggered && (
                          <span>• Last: {new Date(rule.lastTriggered).toLocaleTimeString()}</span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => toggleRule(rule.id)}
                      className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      {rule.enabled ? (
                        <ToggleRight className="w-8 h-8 text-emerald-600" />
                      ) : (
                        <ToggleLeft className="w-8 h-8 text-zinc-350 dark:text-zinc-650" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'digest' && (
            <motion.div
              key="digest-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {/* Daily Briefing column */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-1">
                  <div>
                    <h2 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 font-display">
                      <BookOpen className="w-4 h-4 text-emerald-600" />
                      Daily Intelligence Digest
                    </h2>
                    <p className="text-[10px] text-zinc-450">Aggregated Shariah event briefing</p>
                  </div>
                  <button
                    onClick={() => generateNewDaily(24850000, 98.4)}
                    className="px-2.5 py-1.5 bg-emerald-650 hover:bg-emerald-600 text-white rounded-lg text-[9px] font-bold cursor-pointer"
                  >
                    Fresh Digest
                  </button>
                </div>

                {dailyDigests.length === 0 ? (
                  <div className="p-8 border border-dashed border-zinc-200 rounded-xl text-center">
                    <p className="text-[10px] text-zinc-400">No summaries prepared.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {dailyDigests.slice(0, 2).map((digest, index) => (
                      <div key={digest.id} className="p-5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-4">
                        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-450">
                          <span>Digest Node: {digest.id}</span>
                          <span>{digest.date}</span>
                        </div>

                        <p className="text-[11px] text-zinc-450 leading-relaxed border-l-2 border-emerald-500 pl-3">
                          {digest.portfolioSummary}
                        </p>

                        {digest.recoveryChanges.length > 0 && (
                          <div className="space-y-1.5">
                            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block">Recovery intelligence shifts</span>
                            {digest.recoveryChanges.map((c, i) => (
                              <div key={i} className="text-[10px] bg-zinc-50 dark:bg-zinc-850/45 p-2 rounded border border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                                <span className="font-bold text-zinc-700 dark:text-zinc-300">{c.holding}</span>
                                <span className="text-rose-500 font-mono font-bold">Rating shift: {c.oldScore} → {c.newScore}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <div className="space-y-1">
                            <span className="text-[8px] font-bold text-zinc-450 uppercase tracking-wider block">Identified Opportunities</span>
                            <ul className="list-disc pl-3 text-[9px] text-zinc-450 space-y-0.5">
                              {digest.topOpportunities.map((o, idx) => <li key={idx}>{o}</li>)}
                            </ul>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[8px] font-bold text-zinc-450 uppercase tracking-wider block">Suggested Next Actions</span>
                            <ul className="list-disc pl-3 text-[9px] text-zinc-450 space-y-0.5">
                              {digest.suggestedActions.map((a, idx) => <li key={idx}>{a}</li>)}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Weekly Review column */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-1">
                  <div>
                    <h2 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 font-display">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                      Weekly Review Reports
                    </h2>
                    <p className="text-[10px] text-zinc-450">Compliance trends & portfolio analysis</p>
                  </div>
                  <button
                    onClick={() => generateNewWeekly()}
                    className="px-2.5 py-1.5 bg-emerald-650 hover:bg-emerald-600 text-white rounded-lg text-[9px] font-bold cursor-pointer"
                  >
                    Fresh Review
                  </button>
                </div>

                {weeklyReviews.length === 0 ? (
                  <div className="p-8 border border-dashed border-zinc-200 rounded-xl text-center">
                    <p className="text-[10px] text-zinc-400">No reviews compiled.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {weeklyReviews.slice(0, 2).map((review) => (
                      <div key={review.id} className="p-5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-4">
                        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-450">
                          <span>Report Node: {review.id}</span>
                          <span>{review.startDate} to {review.endDate}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest block">Portfolio Valuation Shift</span>
                            <p className="text-[11px] text-zinc-450 leading-relaxed font-semibold">{review.portfolioPerformance}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest block">Recovery intelligence trends</span>
                            <p className="text-[11px] text-zinc-450 leading-relaxed font-semibold">{review.recoveryTrends}</p>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block">Core compliance lessons learned</span>
                          <div className="space-y-1">
                            {review.lessons.map((lesson, index) => (
                              <div key={index} className="text-[10px] text-zinc-450 flex items-start gap-1.5 bg-zinc-50 dark:bg-zinc-850/45 p-2 rounded">
                                <span className="text-emerald-600 shrink-0">•</span>
                                <span>{lesson}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block font-display">Upcoming Shariah risks</span>
                          <div className="flex flex-wrap gap-1.5">
                            {review.upcomingRisks.map((risk, index) => (
                              <span key={index} className="px-2 py-1 bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-500/10 rounded-lg text-[9px] font-medium">
                                {risk}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'monitoring' && (
            <motion.div
              key="monitoring-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="space-y-6"
            >
              {/* Stats bento layout */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-1.5">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Enabled rules</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold text-zinc-950 dark:text-white font-mono">{stats.activeRulesCount}</span>
                    <span className="text-[9px] text-zinc-400">Active scanners</span>
                  </div>
                </div>

                <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-1.5">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Rule Ingestion Health</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold text-emerald-650 dark:text-emerald-400 font-mono">{stats.ruleHealthPercent}%</span>
                    <span className="text-[9px] text-emerald-600">Online</span>
                  </div>
                </div>

                <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-1.5">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Total Trigger Events</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold text-zinc-950 dark:text-white font-mono">{stats.totalTriggerCount}</span>
                    <span className="text-[9px] text-zinc-450">Historical</span>
                  </div>
                </div>

                <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-1.5">
                  <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Processing Ingestion Queue</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold text-zinc-450 dark:text-zinc-600 font-mono">{stats.processingQueueSize}</span>
                    <span className="text-[9px] text-zinc-400">Items queued</span>
                  </div>
                </div>
              </div>

              {/* Ingestion pipeline and severity distribution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-4">
                  <h3 className="text-xs font-bold text-zinc-950 dark:text-white font-display">Alert Severity Distribution</h3>
                  
                  <div className="space-y-3">
                    {[
                      { key: 'critical', label: 'Critical Severity', count: stats.alertsBySeverity.critical, color: 'bg-rose-500' },
                      { key: 'warning', label: 'Warning Severity', count: stats.alertsBySeverity.warning, color: 'bg-amber-500' },
                      { key: 'info', label: 'Info Notifications', count: stats.alertsBySeverity.info, color: 'bg-blue-500' },
                      { key: 'success', label: 'Compliant & Success', count: stats.alertsBySeverity.success, color: 'bg-emerald-500' }
                    ].map(sev => {
                      const max = Math.max(...Object.values(stats.alertsBySeverity), 1);
                      const percent = (sev.count / max) * 100;
                      return (
                        <div key={sev.key} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-mono">
                            <span className="text-zinc-500">{sev.label}</span>
                            <span className="font-bold text-zinc-800 dark:text-zinc-200">{sev.count}</span>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                            <div className={`h-full ${sev.color}`} style={{ width: `${percent}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl space-y-4 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-zinc-950 dark:text-white font-display">Ingestion Service Logs</h3>
                    <p className="text-[10px] text-zinc-450 mt-1">Audit trail verifying real-time webhook routing, broker compliance status checks, and cron metrics.</p>
                  </div>

                  <div className="p-3 bg-zinc-50 dark:bg-zinc-950/30 border border-zinc-100 dark:border-zinc-800/80 rounded-xl space-y-1.5 font-mono text-[9px] text-zinc-400">
                    <div className="flex justify-between">
                      <span className="text-emerald-600">[OK] 06:23:44</span>
                      <span>Ingestion worker status: IDLE</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-600">[OK] 06:21:00</span>
                      <span>AAOIFI Compliance check completed</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-600">[OK] 06:15:30</span>
                      <span>Sovereign purification tables synced</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-amber-500">[WARN] 05:42:00</span>
                      <span>Sovereign feed database lag detected</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'preferences' && (
            <motion.div
              key="preferences-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="max-w-2xl bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xs"
            >
              <div className="border-b border-zinc-100 dark:border-zinc-800/80 pb-3">
                <h2 className="text-sm font-bold text-zinc-950 dark:text-white font-display">Notification Settings</h2>
                <p className="text-[10px] text-zinc-450 mt-1">Configure your alerting channels and quiet-time configurations.</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Delivery Channels</h3>
                <div className="space-y-3">
                  {[
                    { key: 'inApp', label: 'In-App Notifications', desc: 'Direct alerting within the Amanah dashboard workspace' },
                    { key: 'email', label: 'Email Digest Alerts (Future integration)', desc: 'Full summaries routed directly to your configured mailbox' },
                    { key: 'push', label: 'Push Notifications (Future integration)', desc: 'Mobile push delivery via native system containers' }
                  ].map(pref => (
                    <div key={pref.key} className="flex items-start justify-between gap-4 p-2">
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-zinc-900 dark:text-white">{pref.label}</span>
                        <p className="text-[10px] text-zinc-400">{pref.desc}</p>
                      </div>
                      <button
                        onClick={() => updatePreferences({ [pref.key]: !((preferences as any)[pref.key]) })}
                        className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        {(preferences as any)[pref.key] ? (
                          <ToggleRight className="w-8 h-8 text-emerald-600" />
                        ) : (
                          <ToggleLeft className="w-8 h-8 text-zinc-350 dark:text-zinc-650" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-4">
                  <h3 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Digest Schedules</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-850/35 border border-zinc-100 dark:border-zinc-800 rounded-xl">
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-zinc-900 dark:text-white">Daily Digest</span>
                        <p className="text-[9px] text-zinc-400">Generate structured daily briefing</p>
                      </div>
                      <button
                        onClick={() => updatePreferences({ dailyDigest: !preferences.dailyDigest })}
                        className="cursor-pointer"
                      >
                        {preferences.dailyDigest ? (
                          <ToggleRight className="w-8 h-8 text-emerald-600" />
                        ) : (
                          <ToggleLeft className="w-8 h-8 text-zinc-350 dark:text-zinc-650" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-850/35 border border-zinc-100 dark:border-zinc-800 rounded-xl">
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-zinc-900 dark:text-white">Weekly Review Summary</span>
                        <p className="text-[9px] text-zinc-400">Weekly Shariah compliance performance</p>
                      </div>
                      <button
                        onClick={() => updatePreferences({ weeklySummary: !preferences.weeklySummary })}
                        className="cursor-pointer"
                      >
                        {preferences.weeklySummary ? (
                          <ToggleRight className="w-8 h-8 text-emerald-600" />
                        ) : (
                          <ToggleLeft className="w-8 h-8 text-zinc-350 dark:text-zinc-650" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-4">
                  <h3 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Quiet Hours & Timezone</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase">Enable Quiet Hours</label>
                      <button
                        onClick={() => updatePreferences({ quietHoursEnabled: !preferences.quietHoursEnabled })}
                        className="w-full py-2 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-850/30 border border-zinc-200 dark:border-zinc-750 rounded-lg text-xs font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer"
                      >
                        {preferences.quietHoursEnabled ? 'Enabled (Do not disturb)' : 'Disabled'}
                      </button>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase">Silence Starts</label>
                      <input
                        type="text"
                        value={preferences.quietHoursStart}
                        onChange={(e) => updatePreferences({ quietHoursStart: e.target.value })}
                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-750 rounded-lg text-xs font-mono text-zinc-800 dark:text-zinc-100 outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase">Silence Ends</label>
                      <input
                        type="text"
                        value={preferences.quietHoursEnd}
                        onChange={(e) => updatePreferences({ quietHoursEnd: e.target.value })}
                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-750 rounded-lg text-xs font-mono text-zinc-800 dark:text-zinc-100 outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
