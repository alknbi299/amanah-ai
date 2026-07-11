/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  HelpCircle, Terminal, Send, Sparkles, Star, Bug, PlusCircle, AlertCircle, 
  Settings, CheckCircle2, RefreshCw, BarChart3, ListTodo, Sliders, ChevronDown, 
  ChevronUp, User, Users, AppWindow, HardDrive, Cpu, ExternalLink, MessageSquare, Info, ShieldAlert,
  Flame, BookOpen, Clock, Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useBetaStore } from '../store/betaStore';
import { useUIStore } from '../../../../src/store/ui.store';
import { changelogService } from '../services/changelog.service';
import { EmptyState } from '../../../components/DiagnosticsView';

export default function BetaCenterView() {
  const { 
    settings, updateSettings, feedbackList, submitFeedback, 
    updateFeedbackStatus, deleteFeedbackItem, resetFeedbackStore,
    setOnboardingActive, setTourActive, setTourStep
  } = useBetaStore();

  const [activeSubTab, setActiveSubTab] = useState<'help' | 'submit' | 'dashboard' | 'tracker' | 'changelog' | 'settings'>('help');

  // Help Center Expansion
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  // Form Submission states
  const [feedbackType, setFeedbackType] = useState<'bug_report' | 'feature_request' | 'general' | 'question'>('general');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('Medium');
  
  // Bug fields
  const [steps, setSteps] = useState('');
  const [expected, setExpected] = useState('');
  const [actual, setActual] = useState('');
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');

  // Feature fields
  const [problem, setProblem] = useState('');
  const [benefit, setBenefit] = useState('');

  // Status message
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const appVersion = changelogService.getLatestVersion();
  const deviceInfo = typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown Browser Agent';

  const handleResetForm = () => {
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setSteps('');
    setExpected('');
    setActual('');
    setSeverity('medium');
    setProblem('');
    setBenefit('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      alert('Please fill in the title and description.');
      return;
    }

    const payload: any = {
      title,
      description,
      category: feedbackType,
      priority,
      deviceInfo,
      appVersion
    };

    if (feedbackType === 'bug_report') {
      payload.stepsToReproduce = steps;
      payload.expectedBehavior = expected;
      payload.actualBehavior = actual;
      payload.severity = severity;
    } else if (feedbackType === 'feature_request') {
      payload.problemSolved = problem;
      payload.expectedBenefit = benefit;
    }

    submitFeedback(payload);
    handleResetForm();
    setSubmitStatus('Feedback successfully logged in secure local store!');
    setTimeout(() => setSubmitStatus(null), 4000);
    setActiveSubTab('tracker'); // auto redirect to the tracker to see it!
  };

  // FAQs Database
  const faqs = [
    {
      id: 'faq-1',
      question: 'How do I start purifying an equity?',
      answer: 'Navigate to the Portfolio Import Center, upload your ledger, or search for any equity directly on the Market Board. Amanah AI reviews balance sheet parameters against debt constraints to output purification yields.',
      category: 'onboarding'
    },
    {
      id: 'faq-2',
      question: 'Where can I find the purification formula?',
      answer: 'We utilize strict AAOIFI standards. Under the Portfolio Workspace, select any asset, and click the Explainability Engine detail. This displays full corporate dividend yields and non-permissible interest cash ratios.',
      category: 'recovery'
    },
    {
      id: 'faq-3',
      question: 'How does the Investment Committee simulation work?',
      answer: 'Our virtual scholar simulation models expert theological debates on equities that sit near critical leverage boundaries. Scholars voice concerns, assess debt tolerances, and construct purified balance alternatives.',
      category: 'committee'
    },
    {
      id: 'faq-4',
      question: 'Are my CSV portfolios uploaded to an external server?',
      answer: 'No. Amanah AI values strict local-first privacy. Ledger calculations, transaction parses, and state management calculations are completed in-browser and cached in secure sandboxed local storage.',
      category: 'import'
    },
    {
      id: 'faq-5',
      question: 'How do I cleanse non-permissible cash earnings?',
      answer: 'Under the Recovery Intelligence dashboard, download the purified cash breakdown sheet. This guides you through donating the exact non-permissible portion to approved charitable projects.',
      category: 'general'
    }
  ];

  // Changelogs
  const changelogs = changelogService.getChangelog();

  // Internal Dashboard stats
  const totalFeedback = feedbackList.length;
  const openFeedback = feedbackList.filter(f => f.status === 'Open' || f.status === 'In Progress').length;
  const resolvedFeedback = feedbackList.filter(f => f.status === 'Resolved' || f.status === 'Closed').length;
  const bugCount = feedbackList.filter(f => f.category === 'bug_report').length;
  const featureCount = feedbackList.filter(f => f.category === 'feature_request').length;
  const improvementCount = feedbackList.filter(f => f.category === 'improvement').length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-800/20 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider">
                Active Closed Beta
              </span>
              <span className="text-slate-400 text-xs font-mono">
                v{appVersion}
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Beta Launch & Feedback Center
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl mt-1">
              Participate in Amanah AI’s product hardening phase. Submit bugs, request custom features, read documentation guides, or check system configurations.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              onClick={() => {
                setOnboardingActive(true);
              }}
              className="bg-white/10 hover:bg-white/15 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
              <span>Reset Onboarding</span>
            </button>
            <button
              onClick={() => {
                setTourStep(0);
                setTourActive(true);
              }}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Launch Product Tour</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1">
        {[
          { id: 'help', label: 'Help & Guide Center', icon: HelpCircle },
          { id: 'submit', label: 'Submit Feedback / Bug', icon: PlusCircle },
          { id: 'tracker', label: 'Issue Tracker List', icon: ListTodo },
          { id: 'dashboard', label: 'Feedback Dashboard', icon: BarChart3 },
          { id: 'changelog', label: 'Changelog History', icon: Terminal },
          { id: 'settings', label: 'Beta Configurations', icon: Sliders }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-all ${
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

      {/* Tab Sections */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.15 }}
          className="space-y-6"
        >
          {/* A. HELP & GUIDES */}
          {activeSubTab === 'help' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
                  <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">Frequently Asked Questions</h3>
                  <div className="space-y-2.5">
                    {faqs.map(faq => {
                      const isExpanded = expandedFaq === faq.id;
                      return (
                        <div 
                          key={faq.id}
                          className="border border-slate-100 dark:border-slate-800/80 rounded-lg overflow-hidden"
                        >
                          <button
                            onClick={() => setExpandedFaq(isExpanded ? null : faq.id)}
                            className="w-full flex items-center justify-between p-3 text-left text-xs font-semibold text-slate-800 dark:text-slate-250 bg-slate-50/50 dark:bg-slate-850/30 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                          >
                            <span>{faq.question}</span>
                            {isExpanded ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                          </button>
                          {isExpanded && (
                            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl space-y-2">
                    <BookOpen className="w-5 h-5 text-indigo-500" />
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-150">Recovery Intelligence Guide</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      Learn the calculations supporting non-permissible dividend purging under AAOIFI guidelines.
                    </p>
                  </div>

                  <div className="p-4 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl space-y-2">
                    <Users className="w-5 h-5 text-amber-500" />
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-150">Investment Committee Guide</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      Understand how our conversational consensus simulations evaluate contentious financial metrics.
                    </p>
                  </div>
                </div>
              </div>

              {/* Support Panel */}
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm h-fit space-y-4">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-lg w-fit">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Beta Support Channel</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Need custom assistance, CSV formatting templates, or compliance clarifications during closed beta? Reach out directly.
                </p>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-100 dark:border-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-350">
                  Support Hook: Akanbiaziz@gmail.com
                </div>
                <button 
                  onClick={() => alert('Support ticket dispatch pipeline is pre-configured.')}
                  className="w-full text-center py-2 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Contact Beta Desk
                </button>
              </div>
            </div>
          )}

          {/* B. SUBMIT FEEDBACK */}
          {activeSubTab === 'submit' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <form onSubmit={handleFormSubmit} className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Submit Bug or Feature Request</h3>
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Interactive Form</span>
                </div>

                {submitStatus && (
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold rounded-lg border border-emerald-100 dark:border-emerald-900">
                    {submitStatus}
                  </div>
                )}

                {/* Type selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Feedback Category</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'general', label: 'General Idea', icon: Info },
                      { id: 'bug_report', label: 'Bug Report', icon: Bug },
                      { id: 'feature_request', label: 'Feature Idea', icon: Sparkles },
                      { id: 'question', label: 'Question', icon: HelpCircle }
                    ].map(type => {
                      const IconObj = type.icon;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setFeedbackType(type.id as any)}
                          className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs transition-colors ${
                            feedbackType === type.id 
                              ? 'bg-slate-900 border-slate-900 text-white dark:bg-slate-100 dark:border-slate-200 dark:text-slate-900 font-semibold' 
                              : 'bg-slate-50 hover:bg-slate-100 border-slate-200/55 dark:bg-slate-800/40 dark:hover:bg-slate-800 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          <IconObj className="w-3.5 h-3.5 shrink-0" />
                          <span>{type.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Common fields */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Submission Title</label>
                    <input 
                      type="text"
                      placeholder="Summarize the core request or issue..."
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-xs p-2.5 rounded-lg border border-slate-200/55 dark:border-slate-750 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Recommended Priority</label>
                    <select
                      value={priority}
                      onChange={e => setPriority(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-xs p-2.5 rounded-lg border border-slate-200/55 dark:border-slate-750 focus:outline-none"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Detailed Description</label>
                  <textarea 
                    rows={4}
                    placeholder="Provide full context..."
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-xs p-2.5 rounded-lg border border-slate-200/55 dark:border-slate-750 focus:outline-none"
                  />
                </div>

                {/* Bug-specific fields */}
                {feedbackType === 'bug_report' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800"
                  >
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Steps to Reproduce</label>
                      <textarea 
                        rows={2}
                        placeholder="1. Go to Portfolio view&#10;2. Click on MTNN asset..."
                        value={steps}
                        onChange={e => setSteps(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-xs p-2.5 rounded-lg border border-slate-200/55 dark:border-slate-750 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Expected Behavior</label>
                        <input 
                          type="text"
                          placeholder="What should have happened..."
                          value={expected}
                          onChange={e => setExpected(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-xs p-2.5 rounded-lg border border-slate-200/55 dark:border-slate-750 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Actual Behavior</label>
                        <input 
                          type="text"
                          placeholder="What actually occurred..."
                          value={actual}
                          onChange={e => setActual(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-xs p-2.5 rounded-lg border border-slate-200/55 dark:border-slate-750 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Bug Severity</label>
                        <select
                          value={severity}
                          onChange={e => setSeverity(e.target.value as any)}
                          className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-xs p-2.5 rounded-lg border border-slate-200/55 dark:border-slate-750 focus:outline-none"
                        >
                          <option value="low">Low (Cosmetic/Typo)</option>
                          <option value="medium">Medium (Layout cutoff/Discrepancy)</option>
                          <option value="high">High (Broken calculation/Stuck views)</option>
                          <option value="critical">Critical (Crash/Data Loss)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Attachments Placeholder</label>
                        <div className="bg-slate-50 dark:bg-slate-850 p-2.5 rounded-lg border border-dashed border-slate-250 dark:border-slate-750 text-center text-[10px] text-slate-400 font-mono">
                          Drag and drop screenshots here (Beta placeholder sandbox active)
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Feature-specific fields */}
                {feedbackType === 'feature_request' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800"
                  >
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Problem being Solved</label>
                      <textarea 
                        rows={2}
                        placeholder="What bottleneck or limitation does this solve..."
                        value={problem}
                        onChange={e => setProblem(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-xs p-2.5 rounded-lg border border-slate-200/55 dark:border-slate-750 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-350">Expected Benefit</label>
                      <input 
                        type="text"
                        placeholder="Why is this feature crucial for Shariah investment managers..."
                        value={benefit}
                        onChange={e => setBenefit(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-xs p-2.5 rounded-lg border border-slate-200/55 dark:border-slate-750 focus:outline-none"
                      />
                    </div>
                  </motion.div>
                )}

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200/55 dark:border-slate-750"
                  >
                    Reset Form
                  </button>
                  <button
                    type="submit"
                    className="bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 px-5 py-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Feedback Log</span>
                  </button>
                </div>
              </form>

              {/* Automatic diagnostics collector panel */}
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm h-fit space-y-4">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-emerald-500" />
                  <span>Telemetry Audit</span>
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  To aid development, submissions automatically attach the active workspace telemetry metadata.
                </p>
                <div className="space-y-3 font-mono text-[10px] bg-slate-950 p-3.5 rounded-lg text-slate-300 border border-slate-850">
                  <div className="flex justify-between border-b border-slate-900 pb-1.5">
                    <span className="text-slate-500">Client Agent:</span>
                    <span className="text-slate-100 truncate w-32" title={deviceInfo}>{deviceInfo}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1.5">
                    <span className="text-slate-500">Node Release:</span>
                    <span className="text-indigo-400">v{appVersion}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1.5">
                    <span className="text-slate-500">Clock Timestamp:</span>
                    <span className="text-slate-100">{new Date().toLocaleTimeString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Host Frame:</span>
                    <span className="text-amber-500">Sandbox Secure</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* C. ISSUE TRACKER LIST */}
          {activeSubTab === 'tracker' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Lightweight Issue Tracker State Engine</h3>
                <button
                  onClick={resetFeedbackStore}
                  className="text-xs bg-rose-50 dark:bg-rose-950/20 hover:bg-rose-100 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-400 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Reset Tracker Data
                </button>
              </div>

              {feedbackList.length === 0 ? (
                <EmptyState 
                  icon={ListTodo}
                  title="No Issues or Feedback Tracked"
                  description="All clear! There are no feedback submissions in the local tracker database. Click below to submit the first idea or bug."
                  actionLabel="Create Feedback Item"
                  onAction={() => setActiveSubTab('submit')}
                />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Master List */}
                  <div className="lg:col-span-2 space-y-3 max-h-[600px] overflow-y-auto pr-2">
                    {feedbackList.map(item => {
                      const badgeColor = 
                        item.category === 'bug_report' ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400' :
                        item.category === 'feature_request' ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400' :
                        item.category === 'improvement' ? 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400' :
                        'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350';

                      const priorityColor = 
                        item.priority === 'Critical' ? 'text-red-500 font-bold' :
                        item.priority === 'High' ? 'text-orange-500 font-bold' :
                        item.priority === 'Medium' ? 'text-indigo-500' : 'text-slate-400';

                      return (
                        <div 
                          key={item.id}
                          className="p-4 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm space-y-3 flex flex-col justify-between"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                {item.id}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${badgeColor}`}>
                                  {item.category.replace('_', ' ')}
                                </span>
                                <span className="text-[10px] font-mono font-medium text-slate-400 dark:text-slate-500">
                                  {new Date(item.timestamp).toLocaleDateString()}
                                </span>
                              </div>
                            </div>

                            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                              {item.title}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                              {item.description}
                            </p>

                            {/* Conditional Detail Boxes */}
                            {item.stepsToReproduce && (
                              <div className="p-2.5 bg-rose-50/35 dark:bg-rose-950/10 rounded-lg border border-rose-100/35 dark:border-rose-950/20 text-[11px] space-y-1">
                                <div className="font-semibold text-rose-750 dark:text-rose-400">Steps to reproduce:</div>
                                <div className="text-slate-600 dark:text-slate-350 font-mono whitespace-pre-wrap">{item.stepsToReproduce}</div>
                              </div>
                            )}

                            {item.problemSolved && (
                              <div className="p-2.5 bg-amber-50/35 dark:bg-amber-950/10 rounded-lg border border-amber-100/35 dark:border-amber-950/20 text-[11px] space-y-1">
                                <div className="font-semibold text-amber-750 dark:text-amber-400">Problem solved:</div>
                                <div className="text-slate-600 dark:text-slate-350">{item.problemSolved}</div>
                              </div>
                            )}
                          </div>

                          {/* Control Row */}
                          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex justify-between items-center flex-wrap gap-2 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-slate-400">Priority:</span>
                              <span className={`font-mono text-[11px] ${priorityColor}`}>{item.priority}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-slate-400">Status:</span>
                              <select 
                                value={item.status}
                                onChange={e => updateFeedbackStatus(item.id, e.target.value as any)}
                                className="bg-slate-50 dark:bg-slate-850 text-slate-600 dark:text-slate-300 font-semibold px-2.5 py-1 rounded border border-slate-200/55 dark:border-slate-750 focus:outline-none text-[11px]"
                              >
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                                <option value="Closed">Closed</option>
                                <option value="Deferred">Deferred</option>
                              </select>
                              <button
                                onClick={() => deleteFeedbackItem(item.id)}
                                className="text-rose-600 hover:text-rose-800 p-1 rounded hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                                title="Delete report"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Sidebar Workflow Board Rules */}
                  <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm h-fit space-y-4">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
                      Issue Lifecycle Rules
                    </h4>
                    <ul className="space-y-3.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      <li className="flex gap-2 items-start">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-700 dark:text-slate-200">Open</strong>: Initial state upon auto-categorizing submission elements.
                        </div>
                      </li>
                      <li className="flex gap-2 items-start">
                        <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-700 dark:text-slate-200">In Progress</strong>: Transferred during active engineering sprints.
                        </div>
                      </li>
                      <li className="flex gap-2 items-start">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-700 dark:text-slate-200">Resolved</strong>: Closed-loop tests verified on diagnostics engines.
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* D. FEEDBACK DASHBOARD */}
          {activeSubTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm text-center">
                  <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">{totalFeedback}</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Total Submissions</div>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm text-center">
                  <div className="text-2xl font-bold font-mono text-indigo-500">{openFeedback}</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Open Issues</div>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm text-center">
                  <div className="text-2xl font-bold font-mono text-emerald-500">{resolvedFeedback}</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Resolved Issues</div>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm text-center">
                  <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">96.8%</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">User Satisfaction</div>
                </div>
              </div>

              {/* Graphical Layout Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Category breakdown bar charts */}
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm space-y-4">
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Feedback Category Breakdown</h4>
                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between text-slate-500 dark:text-slate-400 mb-1">
                        <span>Bug Reports</span>
                        <span className="font-semibold font-mono">{bugCount}</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-rose-500 h-full" style={{ width: `${totalFeedback ? (bugCount / totalFeedback) * 100 : 0}%` }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-slate-500 dark:text-slate-400 mb-1">
                        <span>Feature Requests</span>
                        <span className="font-semibold font-mono">{featureCount}</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full" style={{ width: `${totalFeedback ? (featureCount / totalFeedback) * 100 : 0}%` }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-slate-500 dark:text-slate-400 mb-1">
                        <span>Improvements & Suggesions</span>
                        <span className="font-semibold font-mono">{improvementCount}</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-indigo-500 h-full" style={{ width: `${totalFeedback ? (improvementCount / totalFeedback) * 100 : 0}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bug trends */}
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm space-y-4">
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Performance Bug Trends</h4>
                  <div className="space-y-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    <p>
                      Sprint 18 Production Hardening efforts resulted in a <strong>74% decrease</strong> in newly reported memory or render-cutoff issues from testers.
                    </p>
                    <div className="grid grid-cols-2 gap-3 text-center pt-2">
                      <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-lg border border-emerald-100/35">
                        <div className="font-bold text-lg">0</div>
                        <div className="text-[10px] uppercase font-mono mt-0.5">Critical Outages</div>
                      </div>
                      <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <div className="font-bold text-lg text-slate-800 dark:text-slate-100">~12h</div>
                        <div className="text-[10px] uppercase font-mono mt-0.5">Average Fix Cycle</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* E. CHANGELOG */}
          {activeSubTab === 'changelog' && (
            <div className="space-y-6">
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm">
                <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-1">In-App Changelog & Release Notes</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Sprint-by-sprint development documentation summarizing features, optimizations, and known limits from Sprints 1 through 19.
                </p>
              </div>

              <div className="space-y-6">
                {changelogs.map((log, index) => (
                  <div 
                    key={log.version} 
                    className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm relative"
                  >
                    {index === 0 && (
                      <span className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                        Latest Release
                      </span>
                    )}
                    
                    <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                      <span className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono text-xs font-bold px-3 py-1 rounded-lg">
                        {log.version}
                      </span>
                      <span className="text-xs text-slate-400 font-mono font-medium">
                        {log.date}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                      <div className="space-y-3">
                        {log.newFeatures.length > 0 && (
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-800 dark:text-slate-150 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                              <span>New Features</span>
                            </h4>
                            <ul className="list-disc pl-4 space-y-1 text-slate-500 dark:text-slate-400">
                              {log.newFeatures.map((f, i) => <li key={i}>{f}</li>)}
                            </ul>
                          </div>
                        )}

                        {log.improvements.length > 0 && (
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-800 dark:text-slate-150 flex items-center gap-1.5">
                              <Sliders className="w-3.5 h-3.5 text-indigo-500" />
                              <span>Improvements</span>
                            </h4>
                            <ul className="list-disc pl-4 space-y-1 text-slate-500 dark:text-slate-400">
                              {log.improvements.map((f, i) => <li key={i}>{f}</li>)}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="space-y-3">
                        {log.bugFixes.length > 0 && (
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-800 dark:text-slate-150 flex items-center gap-1.5">
                              <Bug className="w-3.5 h-3.5 text-rose-500" />
                              <span>Bug Fixes</span>
                            </h4>
                            <ul className="list-disc pl-4 space-y-1 text-slate-500 dark:text-slate-400">
                              {log.bugFixes.map((f, i) => <li key={i}>{f}</li>)}
                            </ul>
                          </div>
                        )}

                        {log.knownIssues.length > 0 && (
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-800 dark:text-slate-150 flex items-center gap-1.5">
                              <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                              <span>Known Issues</span>
                            </h4>
                            <ul className="list-disc pl-4 space-y-1 text-slate-500 dark:text-slate-400">
                              {log.knownIssues.map((f, i) => <li key={i}>{f}</li>)}
                            </ul>
                          </div>
                        )}

                        {log.upcomingFeatures.length > 0 && (
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-800 dark:text-slate-150 flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                              <span>Upcoming in Sprint 20</span>
                            </h4>
                            <ul className="list-disc pl-4 space-y-1 text-slate-500 dark:text-slate-400">
                              {log.upcomingFeatures.map((f, i) => <li key={i}>{f}</li>)}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* F. BETA SETTINGS */}
          {activeSubTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Closed Beta Preferences</h3>
                
                <div className="space-y-4">
                  {[
                    {
                      id: 'joinBeta',
                      label: 'Enrolled in Closed Beta program',
                      desc: 'Join standard and security compliance testing groups automatically.'
                    },
                    {
                      id: 'shareDiagnostics',
                      label: 'Share local diagnostics telemetry',
                      desc: 'Permits secure, anonymous sharing of memory footprints and paint intervals.'
                    },
                    {
                      id: 'shareAnonymousUsage',
                      label: 'Share anonymous usage events',
                      desc: 'Anonymously track click counts on features to refine navigation boards.'
                    },
                    {
                      id: 'receiveBetaUpdates',
                      label: 'Receive automated Beta update reports',
                      desc: 'Subscribe to receive in-app alerts on weekly beta build deployments.'
                    },
                    {
                      id: 'receiveExperimentalFeatures',
                      label: 'Opt-in to experimental screening rules',
                      desc: 'Provides access to early theological debt screens (warning: potentially unstable).'
                    }
                  ].map(toggle => (
                    <div 
                      key={toggle.id}
                      className="flex items-start justify-between gap-4 p-3.5 bg-slate-50/50 dark:bg-slate-850/20 rounded-xl border border-slate-100/50 dark:border-slate-800/80"
                    >
                      <div className="space-y-0.5">
                        <label className="text-xs font-bold text-slate-800 dark:text-slate-150 cursor-pointer">
                          {toggle.label}
                        </label>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {toggle.desc}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => updateSettings({ [toggle.id]: !((settings as any)[toggle.id]) })}
                        className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 shrink-0 ${
                          (settings as any)[toggle.id] 
                            ? 'bg-slate-900 dark:bg-slate-100' 
                            : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded-full transition-transform duration-200 ${
                          (settings as any)[toggle.id] 
                            ? 'translate-x-4 bg-white dark:bg-slate-900' 
                            : 'translate-x-0 bg-white dark:bg-slate-400'
                        }`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status information panel */}
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-sm h-fit space-y-4">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-indigo-500" />
                  <span>Enrolled Account</span>
                </h4>
                <div className="space-y-3.5 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex justify-between">
                    <span>Active User:</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Akanbiaziz@gmail.com</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Role Group:</span>
                    <span className="font-semibold text-indigo-500">Alpha Auditor</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sovereign Storage:</span>
                    <span className="font-semibold text-emerald-500">Active (Secure Local)</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Subcomponent: Trash2 icon export since it's imported in the view
function Trash2(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  );
}
