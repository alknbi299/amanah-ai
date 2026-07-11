/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  X, CheckCircle, Shield, Cpu, HelpCircle, ArrowRight, ArrowLeft, 
  Database, Flame, Sparkles, BookOpen, UserCheck, KeyRound, Star, UploadCloud
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useBetaStore } from '../store/betaStore';
import { trackOnboarding } from '../utils';
import { useUIStore } from '../../../../src/store/ui.store';

export default function OnboardingModal() {
  const { onboardingActive, setOnboardingCompleted, setOnboardingActive } = useBetaStore();
  const { setView } = useUIStore();
  const [step, setStep] = useState(0);

  if (!onboardingActive) return null;

  const steps = [
    {
      title: 'Welcome to Amanah AI',
      subtitle: 'The Sovereign Portfolio Purifier & Shariah Compliance Suite',
      icon: Sparkles,
      color: 'from-amber-500 to-amber-600',
      content: (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Amanah AI is an advanced, enterprise-grade investment intelligence platform designed to purify global equities, detect underlying Shariah leverage risks, and model consensus committee debates.
          </p>
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs leading-relaxed flex gap-3">
            <Shield className="w-5 h-5 shrink-0 text-amber-500" />
            <div>
              <span className="font-semibold">Prudential Purification Standards:</span> Our financial screens align fully with international AAOIFI standards, protecting your wealth from impermissible elements with strict math constraints.
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Evidence-First Philosophy',
      subtitle: 'Audit trails and explainable validation paths',
      icon: BookOpen,
      color: 'from-indigo-500 to-indigo-600',
      content: (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            We never deliver generic AI advice. Every compliant rating is backed by real corporate filings, full mathematical debt-to-asset quotients, and transparent explainability tracks.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-750 text-center">
              <Cpu className="w-5 h-5 mx-auto mb-2 text-indigo-500" />
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">Deep Explainability</div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Audit exact screening formulas.</p>
            </div>
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-750 text-center">
              <UserCheck className="w-5 h-5 mx-auto mb-2 text-indigo-500" />
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">Committee Simulator</div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Model virtual scholars.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Sovereign Portfolio Privacy',
      subtitle: 'Local-first encryption safeguards',
      icon: Shield,
      color: 'from-emerald-500 to-emerald-600',
      content: (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Your investment holdings are strictly yours. Amanah AI processes portfolio uploads inside a secure local sandbox, using edge calculations that do not sell or index your private transaction histories.
          </p>
          <div className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs">
            <KeyRound className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>Encrypted offline backups prevent data loss while preserving your corporate anonymity.</span>
          </div>
        </div>
      )
    },
    {
      title: 'Interactive Guided Tour',
      subtitle: 'Learn how to navigate the purifier',
      icon: HelpCircle,
      color: 'from-blue-500 to-blue-600',
      content: (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            During our closed beta, we recommend initiating the <strong>Interactive Product Tour</strong> to highlight critical features like Recovery Intelligence, Capital Allocations, and live AI copilots.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            You can restart or trigger the visual tour guides at any time directly through the sidebar settings or the newly added Diagnostics Panel.
          </p>
        </div>
      )
    },
    {
      title: 'Load Your Portfolio Ledger',
      subtitle: 'Start purifying your assets',
      icon: UploadCloud,
      color: 'from-violet-500 to-violet-600',
      content: (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            To unlock the full potential of Amanah AI, upload a custom transaction CSV ledger or try out our pre-populated mock dataset.
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => {
                setOnboardingCompleted(true);
                setView('import');
              }}
              className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Upload CSV Now</span>
            </button>
            <button
              onClick={() => {
                setOnboardingCompleted(true);
                setView('portfolio');
              }}
              className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-150 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-semibold text-xs rounded-xl transition-colors border border-slate-200/55 dark:border-slate-700/60"
            >
              Explore Sample Portfolio
            </button>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    trackOnboarding(step, 'next');
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setOnboardingCompleted(true);
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleSkip = () => {
    trackOnboarding(step, 'skip');
    setOnboardingCompleted(true);
  };

  const currentStepData = steps[step];
  const Icon = currentStepData.icon;

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Banner */}
        <div className={`p-6 bg-gradient-to-r ${currentStepData.color} text-white relative shrink-0`}>
          <button 
            onClick={handleSkip}
            className="absolute top-4 right-4 p-1 rounded-full bg-black/10 hover:bg-black/20 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-white/10 shrink-0 text-white">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">{currentStepData.title}</h2>
              <p className="text-xs text-white/80 font-medium">{currentStepData.subtitle}</p>
            </div>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 flex-1 overflow-y-auto space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
            >
              {currentStepData.content}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer controls */}
        <div className="p-6 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between shrink-0">
          <div className="flex gap-1">
            {steps.map((_, idx) => (
              <div 
                key={idx}
                className={`w-2 h-2 rounded-full transition-colors duration-150 ${
                  idx === step 
                    ? 'bg-slate-900 dark:bg-white' 
                    : 'bg-slate-200 dark:bg-slate-800'
                }`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            {step > 0 && (
              <button
                onClick={handlePrev}
                className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            )}
            
            <button
              onClick={handleSkip}
              className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-400 transition-colors"
            >
              Skip
            </button>

            <button
              onClick={handleNext}
              className="inline-flex items-center gap-1 px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900 rounded-lg shadow-sm transition-colors"
            >
              <span>{step === steps.length - 1 ? 'Get Started' : 'Continue'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
