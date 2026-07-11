/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  X, HelpCircle, ArrowRight, ArrowLeft, CheckCircle2, Navigation,
  LayoutDashboard, Briefcase, Flame, Users, Sparkles, LineChart, Bell, UploadCloud, Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useBetaStore } from '../store/betaStore';
import { useUIStore, AppView } from '../../../../src/store/ui.store';

export default function ProductTour() {
  const { tourActive, tourStep, setTourActive, setTourStep, setTourCompleted } = useBetaStore();
  const { setView } = useUIStore();

  if (!tourActive) return null;

  const tourSteps = [
    {
      title: 'Portfolio Workspace',
      description: 'Review compliance status, dividend purification ratios, and cash parameters under strict AAOIFI formulas.',
      view: 'portfolio' as AppView,
      icon: Briefcase,
      color: 'border-emerald-500'
    },
    {
      title: 'Recovery Intelligence™',
      description: 'Audit cleansing plans, discover purifying thresholds, and view detailed step-by-step transaction logs.',
      view: 'recovery-dashboard' as AppView,
      icon: Flame,
      color: 'border-amber-500'
    },
    {
      title: 'Investment Committee™',
      description: 'Model virtual scholar debates on assets that hover near critical compliance leverage levels.',
      view: 'committee-room' as AppView,
      icon: Users,
      color: 'border-indigo-500'
    },
    {
      title: 'Amanah AI Copilot™',
      description: 'Consult our conversational companion about screening logic, purifying rules, or market fluctuations.',
      view: 'ai-chat' as AppView,
      icon: Sparkles,
      color: 'border-blue-500'
    },
    {
      title: 'Capital Allocation Optimizer™',
      description: 'Simulate and restructure assets to maximize financial yield while keeping Shariah risks within target bounds.',
      view: 'capital-allocation' as AppView,
      icon: LineChart,
      color: 'border-violet-500'
    },
    {
      title: 'Alerts & Automation',
      description: 'Establish automated monitors to alert you if corporate debt ratios exceed limits during quarterly filings.',
      view: 'automation' as AppView,
      icon: Bell,
      color: 'border-rose-500'
    },
    {
      title: 'Portfolio Import Center',
      description: 'Securely parse and load transaction CSV spreadsheets within a sandboxed browser environment.',
      view: 'import' as AppView,
      icon: UploadCloud,
      color: 'border-sky-500'
    },
    {
      title: 'System Settings',
      description: 'Manage security profiles, encrypt offline backups, or opt-in to experimental feature releases.',
      view: 'settings' as AppView,
      icon: Settings,
      color: 'border-slate-500'
    }
  ];

  const currentStepData = tourSteps[tourStep];
  const Icon = currentStepData.icon;

  const handleNext = () => {
    if (tourStep < tourSteps.length - 1) {
      const nextStep = tourStep + 1;
      setTourStep(nextStep);
      // Synchronize views for the ultimate interactive experience!
      setView(tourSteps[nextStep].view);
    } else {
      setTourCompleted(true);
      setTourActive(false);
    }
  };

  const handlePrev = () => {
    if (tourStep > 0) {
      const prevStep = tourStep - 1;
      setTourStep(prevStep);
      setView(tourSteps[prevStep].view);
    }
  };

  const handleExit = () => {
    setTourActive(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={tourStep}
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          className={`bg-slate-900 text-white border-2 ${currentStepData.color} rounded-2xl p-5 shadow-2xl space-y-4`}
        >
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-white/15 text-white">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-semibold">
                  Tour Step {tourStep + 1} of {tourSteps.length}
                </span>
                <h4 className="text-sm font-bold text-slate-100">{currentStepData.title}</h4>
              </div>
            </div>
            <button 
              onClick={handleExit}
              className="text-slate-400 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Description */}
          <p className="text-xs text-slate-300 leading-relaxed">
            {currentStepData.description}
          </p>

          <div className="p-2 bg-white/5 rounded-lg border border-white/10 flex items-center justify-between text-[10px] text-slate-400 font-mono">
            <span>Synchronizing View:</span>
            <span className="text-slate-200 capitalize font-semibold">{currentStepData.view.replace('-', ' ')}</span>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex gap-1">
              {tourSteps.map((_, idx) => (
                <div 
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full ${
                    idx === tourStep ? 'bg-white' : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              {tourStep > 0 && (
                <button
                  onClick={handlePrev}
                  className="p-1.5 text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1 font-medium"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Prev</span>
                </button>
              )}
              
              <button
                onClick={handleNext}
                className="bg-white text-slate-900 font-bold text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-slate-100 transition-colors shadow-sm"
              >
                <span>{tourStep === tourSteps.length - 1 ? 'Finish Tour' : 'Next'}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
