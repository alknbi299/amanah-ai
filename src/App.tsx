/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { usePortfolioStore, AppView } from './store/portfolioStore';
import DashboardView from './components/DashboardView';
import PortfolioView from './components/PortfolioView';
import HoldingDetailView from './components/HoldingDetailView';
import WatchlistView from './components/WatchlistView';
import GoalsView from './components/GoalsView';
import InsightsView from './components/InsightsView';
import AIChatView from './components/AIChatView';
import AboutView from './components/AboutView';
import SettingsView from './components/SettingsView';
import HoldingModal from './components/HoldingModal';
import MarketView from './components/MarketView';
import IntelligenceCoreView from './components/IntelligenceCoreView';
import TodaysDecisionsView from './features/decision/components/TodaysDecisionsView';
import SignalsDashboardView from './features/signals/components/SignalsDashboardView';
import { SignalsHistoryView } from './features/signals/components/SignalsHistoryView';
import RecoveryDashboardView from './features/recovery/components/RecoveryDashboardView';
import { ExplainabilityDashboardView } from './features/explainability/components/ExplainabilityDashboardView';
import { KnowledgeDashboardView } from './features/knowledge/components/KnowledgeDashboardView';
import { CommitteeDashboardView } from './features/committee/components/CommitteeDashboardView';
import { CapitalAllocationDashboard } from './features/capital-allocation/components/CapitalAllocationDashboard';
import { ProviderHealthDashboard } from './features/data-platform/components/ProviderHealthDashboard';
import ImportCenterView from './features/import/components/ImportCenterView';
import AlertCenterView from './features/automation/components/AlertCenterView';
import DiagnosticsView from './components/DiagnosticsView';
import BetaCenterView from './features/beta/components/BetaCenterView';
import OnboardingModal from './features/beta/components/OnboardingModal';
import ProductTour from './features/beta/components/ProductTour';

import { 
  LayoutDashboard, Briefcase, MessageSquare, Info, Settings, 
  Menu, X, Shield, Plus, Sparkles, Coins, HelpCircle, Moon, Sun, ChevronRight,
  Eye, Target, LineChart, Globe, Cpu, CheckCircle2, Radio, History, Compass, Brain, Users,
  Database, UploadCloud, Bell, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AuthProvider } from './features/auth/providers/AuthProvider';
import AuthGate from './features/auth/components/AuthGate';
import AccountSettingsView from './features/auth/components/AccountSettingsView';
import { useAuth } from './features/auth/hooks/useAuth';

export function AppContent() {
  const { currentView, selectedStockTicker, setView, settings, updateSettings, getPortfolioStats } = usePortfolioStore();
  const { user } = useAuth();
  
  // UI States
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHoldingModalOpen, setIsHoldingModalOpen] = useState(false);
  const [holdingEditTicker, setHoldingEditTicker] = useState<string | null>(null);

  // Sync theme on mount and watch system preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleSystemThemeChange = () => {
      if (settings.theme === 'system') {
        if (mediaQuery.matches) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
    };

    // Apply initial state
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (settings.theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else if (settings.theme === 'system') {
      if (mediaQuery.matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, [settings.theme]);

  const stats = getPortfolioStats();
  const currencySymbol = settings.currency === 'NGN' ? '₦' : '$';
  const currencyRate = settings.currency === 'NGN' ? 1 : 0.00065;

  const handleOpenAddHolding = () => {
    setHoldingEditTicker(null);
    setIsHoldingModalOpen(true);
  };

  const handleOpenEditHolding = (ticker: string) => {
    setHoldingEditTicker(ticker);
    setIsHoldingModalOpen(true);
  };

  // Sidebar Links
  const sidebarLinks = [
    { view: 'dashboard' as AppView, label: 'Dashboard', icon: LayoutDashboard },
    { view: 'portfolio' as AppView, label: 'Holdings Directory', icon: Briefcase },
    { view: 'market' as AppView, label: 'Market Intelligence', icon: Globe },
    { view: 'intelligence' as AppView, label: 'Intelligence Core', icon: Cpu },
    { view: 'todays-decisions' as AppView, label: "Today's Decisions", icon: CheckCircle2 },
    { view: 'signals-dashboard' as AppView, label: "Signals Engine", icon: Radio },
    { view: 'signals-history' as AppView, label: "Signals Ledger", icon: History },
    { view: 'recovery-dashboard' as AppView, label: "Recovery Intelligence", icon: Compass },
    { view: 'explainability-dashboard' as AppView, label: "Explainability Engine", icon: Eye },
    { view: 'knowledge-dashboard' as AppView, label: "Knowledge Engine", icon: Brain },
    { view: 'committee-room' as AppView, label: "Investment Committee", icon: Users },
    { view: 'capital-allocation' as AppView, label: "Capital Allocation", icon: Coins },
    { view: 'data-platform' as AppView, label: "Live Data Platform", icon: Database },
    { view: 'watchlist' as AppView, label: 'Strategic Watchlist', icon: Eye },
    { view: 'goals' as AppView, label: 'Investment Goals', icon: Target },
    { view: 'insights' as AppView, label: 'Wealth Insights', icon: LineChart },
    { view: 'ai-chat' as AppView, label: 'Amanah AI Chat', icon: MessageSquare },
    { view: 'about' as AppView, label: 'Islamic Investing', icon: Info },
    { view: 'import' as AppView, label: 'Portfolio Import', icon: UploadCloud },
    { view: 'automation' as AppView, label: 'Alerts & Automation', icon: Bell },
    { view: 'settings' as AppView, label: 'System Settings', icon: Settings },
    { view: 'account' as AppView, label: 'Account & Backups', icon: Shield },
    { view: 'diagnostics' as AppView, label: 'Diagnostics & Health', icon: Activity },
    { view: 'beta' as AppView, label: 'Beta Feedback Center', icon: Sparkles },
  ];

  const activeLink = sidebarLinks.find(link => link.view === currentView) || sidebarLinks[0];

  return (
    <div className={`min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-200`}>
      
      {/* Top Mobile Bar */}
      <header className="lg:hidden flex items-center justify-between px-5 py-4 bg-white dark:bg-zinc-900 border-b border-zinc-150 dark:border-zinc-850 sticky top-0 z-40 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-600 text-white font-bold font-display">
            A
          </div>
          <span className="font-bold text-zinc-950 dark:text-white font-display text-base tracking-tight">
            Amanah <span className="text-emerald-600">AI</span>
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Quick theme toggle on mobile */}
          <button
            onClick={() => {
              let next: 'light' | 'dark' | 'system' = 'light';
              if (settings.theme === 'light') next = 'dark';
              else if (settings.theme === 'dark') next = 'system';
              updateSettings({ theme: next });
            }}
            className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer flex items-center justify-center"
            title={`Current theme: ${settings.theme}. Click to cycle.`}
          >
            {settings.theme === 'light' && <Moon className="w-4.5 h-4.5" />}
            {settings.theme === 'dark' && <Sparkles className="w-4.5 h-4.5 text-blue-500" />}
            {settings.theme === 'system' && <Sun className="w-4.5 h-4.5 text-amber-500" />}
          </button>
          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row relative">
        {/* Left Sidebar on Desktop */}
        <aside className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-zinc-900 border-r border-zinc-150 dark:border-zinc-850 flex flex-col justify-between p-6 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:h-screen
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="space-y-6">
            {/* Header / Logo */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-600 text-white shadow-xs font-bold font-display text-lg">
                  A
                </div>
                <div>
                  <h2 className="font-extrabold text-zinc-950 dark:text-white font-display text-base tracking-tight leading-none">
                    Amanah <span className="text-emerald-600">AI</span>
                  </h2>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider uppercase mt-1 block">
                    Islamic Wealth OS
                  </span>
                </div>
              </div>
              
              {/* Mobile Menu Close */}
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="lg:hidden p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* User Profile Info */}
            <div 
              onClick={() => {
                setView('account');
                setIsMobileMenuOpen(false);
              }}
              className="p-3 bg-zinc-50/80 dark:bg-zinc-850/30 border border-zinc-150 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-850/60 rounded-xl flex items-center gap-2.5 cursor-pointer transition-all"
            >
              <div className="flex items-center justify-center w-8.5 h-8.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-bold text-xs font-display shrink-0">
                {user?.displayName ? user.displayName.slice(0, 2).toUpperCase() : 'AA'}
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white truncate">{user?.displayName || 'Akanbi Aziz'}</h4>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 truncate font-mono">{user?.email || 'Akanbiaziz@gmail.com'}</p>
              </div>
            </div>

            {/* Total Portfolio Mini-Widget */}
            <div className="p-4 bg-linear-to-b from-emerald-500 to-emerald-600 text-white rounded-2xl shadow-xs space-y-2">
              <span className="text-[10px] font-semibold text-emerald-100 tracking-wider uppercase block">
                Total Halal Capital
              </span>
              <div className="text-lg font-bold font-mono tracking-tight leading-none">
                {currencySymbol}{(stats.totalValue * currencyRate).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-50/90 pt-1">
                <span className="px-1.5 py-0.5 bg-emerald-700/40 text-emerald-50 font-semibold rounded-md font-mono">
                  +{stats.totalProfitLossPercent.toFixed(1)}%
                </span>
                <span>all-time returns</span>
              </div>
            </div>

            {/* Nav Links */}
            <nav className="space-y-1.5 pt-2">
              {sidebarLinks.map((link) => {
                const Icon = link.icon;
                const isActive = currentView === link.view || (link.view === 'portfolio' && currentView === 'holding-detail');
                return (
                  <button
                    key={link.view}
                    onClick={() => {
                      setView(link.view);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`
                      w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer group
                      ${isActive 
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-l-4 border-emerald-600' 
                        : 'text-zinc-550 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100/50 dark:hover:bg-zinc-850/20'
                      }
                    `}
                  >
                    <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-105 ${isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-400 dark:text-zinc-500'}`} />
                    <span className="flex-1 text-left">{link.label}</span>
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-zinc-400 transition-opacity" />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Footer of Sidebar */}
          <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-850">
            {/* Desktop Quick Theme Switch */}
            <div className="flex items-center justify-between p-2.5 bg-zinc-50 dark:bg-zinc-850/20 border border-zinc-100 dark:border-zinc-800 rounded-xl text-xs">
              <span className="text-zinc-500 font-semibold capitalize">Theme: {settings.theme}</span>
              <button
                onClick={() => {
                  let next: 'light' | 'dark' | 'system' = 'light';
                  if (settings.theme === 'light') next = 'dark';
                  else if (settings.theme === 'dark') next = 'system';
                  updateSettings({ theme: next });
                }}
                className="p-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer flex items-center justify-center"
                title={`Current theme: ${settings.theme}. Click to cycle.`}
              >
                {settings.theme === 'light' && <Moon className="w-4.5 h-4.5" />}
                {settings.theme === 'dark' && <Sparkles className="w-4.5 h-4.5 text-blue-500" />}
                {settings.theme === 'system' && <Sun className="w-4.5 h-4.5 text-amber-500" />}
              </button>
            </div>

            <div className="text-[10px] text-zinc-400 font-mono flex items-center justify-between">
              <span>Sovereign Wealth V1.0</span>
              <span className="font-semibold text-emerald-600">● Sandbox</span>
            </div>
          </div>
        </aside>

        {/* Desktop Overlay for mobile sidebar */}
        {isMobileMenuOpen && (
          <div 
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 backdrop-blur-xs lg:hidden"
          />
        )}

        {/* Main Content Pane */}
        <main className="flex-1 min-w-0 overflow-y-auto px-5 py-6 md:px-8 md:py-8">
          {/* Active View Container with nice slide transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView === 'holding-detail' ? `detail-${selectedStockTicker}` : currentView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              {currentView === 'dashboard' && (
                <DashboardView onAddPosition={handleOpenAddHolding} />
              )}
              {currentView === 'portfolio' && (
                <PortfolioView 
                  onAddPosition={handleOpenAddHolding} 
                  onEditPosition={handleOpenEditHolding} 
                />
              )}
              {currentView === 'market' && (
                <MarketView />
              )}
              {currentView === 'intelligence' && (
                <IntelligenceCoreView />
              )}
              {(currentView === 'todays-decisions' || currentView === 'decision-detail') && (
                <TodaysDecisionsView />
              )}
              {currentView === 'signals-dashboard' && (
                <SignalsDashboardView />
              )}
              {currentView === 'signals-history' && (
                <SignalsHistoryView />
              )}
              {currentView === 'recovery-dashboard' && (
                <RecoveryDashboardView />
              )}
              {currentView === 'explainability-dashboard' && (
                <ExplainabilityDashboardView />
              )}
              {currentView === 'knowledge-dashboard' && (
                <KnowledgeDashboardView />
              )}
              {currentView === 'committee-room' && (
                <CommitteeDashboardView />
              )}
              {currentView === 'capital-allocation' && (
                <CapitalAllocationDashboard />
              )}
              {currentView === 'data-platform' && (
                <ProviderHealthDashboard />
              )}
              {currentView === 'watchlist' && (
                <WatchlistView />
              )}
              {currentView === 'goals' && (
                <GoalsView />
              )}
              {currentView === 'insights' && (
                <InsightsView />
              )}
              {currentView === 'holding-detail' && (
                <HoldingDetailView />
              )}
              {currentView === 'ai-chat' && (
                <AIChatView />
              )}
              {currentView === 'about' && (
                <AboutView />
              )}
              {currentView === 'import' && (
                <ImportCenterView />
              )}
              {currentView === 'automation' && (
                <AlertCenterView />
              )}
              {currentView === 'settings' && (
                <SettingsView />
              )}
              {currentView === 'account' && (
                <AccountSettingsView />
              )}
              {currentView === 'diagnostics' && (
                <DiagnosticsView />
              )}
              {currentView === 'beta' && (
                <BetaCenterView />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Onboarding & Walkthrough Guides */}
      <OnboardingModal />
      <ProductTour />

      {/* Shared Holding Add/Edit Transaction Modal */}
      <HoldingModal 
        isOpen={isHoldingModalOpen}
        onClose={() => setIsHoldingModalOpen(false)}
        editTicker={holdingEditTicker}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AuthGate>
        <AppContent />
      </AuthGate>
    </AuthProvider>
  );
}
