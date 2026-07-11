/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { 
  ArrowLeft, Shield, AlertCircle, ChevronRight, TrendingUp, TrendingDown,
  Sparkles, Layers, DollarSign, Award, Clock, PieChart as PieIcon, LineChart as LineIcon,
  ThumbsUp, AlertTriangle, BookOpen, Gift, Activity, ListOrdered, FileText, Globe, Landmark,
  BarChart3, Scale, Newspaper, CheckCircle, HelpCircle, BadgePercent, Calendar, HelpCircle as HelpIcon,
  ArrowRightLeft, Briefcase, Zap, Info, Info as InfoIcon
} from 'lucide-react';
import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, CartesianGrid } from 'recharts';

import { financialsService } from '../services/financials.service';
import { earningsService } from '../services/earnings.service';
import { dividendService } from '../services/dividend.service';
import { corporateActionsService } from '../services/corporateActions.service';
import { historyService } from '../services/history.service';
import { newsService } from '../services/news.service';

import { QuarterlyReport, AnnualReport, DividendHistoryItem, CorporateAction, HistoricalPricePoint } from '../types/stock.types';
import { NewsItem } from '../types/news.types';

type DetailTab = 'overview' | 'financials' | 'valuation' | 'history' | 'news' | 'dividends' | 'actions' | 'ai';

export default function HoldingDetailView() {
  const { selectedStockTicker, stocks, holdings, transactions, settings, setView } = usePortfolioStore();
  
  const currentStock = stocks.find(s => s.ticker === selectedStockTicker);
  const holding = holdings.find(h => h.stockTicker === selectedStockTicker);

  // States for sub-tab navigation
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [historyRange, setHistoryRange] = useState<'1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '5Y' | 'Max'>('1M');

  // Async data states
  const [quarterlyReports, setQuarterlyReports] = useState<QuarterlyReport[]>([]);
  const [annualReports, setAnnualReports] = useState<AnnualReport[]>([]);
  const [earningsHistory, setEarningsHistory] = useState<any[]>([]);
  const [dividendHistory, setDividendHistory] = useState<DividendHistoryItem[]>([]);
  const [corporateActions, setCorporateActions] = useState<CorporateAction[]>([]);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [historicalPrices, setHistoricalPrices] = useState<HistoricalPricePoint[]>([]);
  const [financialHighlights, setFinancialHighlights] = useState<any>(null);

  // Load all asynchronous data on mount/ticker change
  useEffect(() => {
    if (!selectedStockTicker) return;

    let isMounted = true;

    async function loadData() {
      try {
        const qReports = await financialsService.getQuarterlyReports(selectedStockTicker);
        const aReports = await financialsService.getAnnualReports(selectedStockTicker);
        const eHistory = await earningsService.getEarningsHistory(selectedStockTicker);
        const divHistory = await dividendService.getDividendHistory(selectedStockTicker);
        const corpActions = await corporateActionsService.getCorporateActions(selectedStockTicker);
        const tickerNews = await newsService.getNewsForTicker(selectedStockTicker);
        const fHighlights = await financialsService.getFinancialHighlights(selectedStockTicker);

        if (isMounted) {
          setQuarterlyReports(qReports);
          setAnnualReports(aReports);
          setEarningsHistory(eHistory);
          setDividendHistory(divHistory);
          setCorporateActions(corpActions);
          setNewsItems(tickerNews);
          setFinancialHighlights(fHighlights);
        }
      } catch (err) {
        console.error('Error loading stock workspace data:', err);
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, [selectedStockTicker]);

  // Load historical prices when ticker or time range changes
  useEffect(() => {
    if (!selectedStockTicker) return;

    let isMounted = true;
    async function loadHistory() {
      try {
        const prices = await historyService.getHistoricalPrices(selectedStockTicker, historyRange);
        if (isMounted) {
          setHistoricalPrices(prices);
        }
      } catch (err) {
        console.error('Error loading historical prices:', err);
      }
    }

    loadHistory();
    return () => {
      isMounted = false;
    };
  }, [selectedStockTicker, historyRange]);

  if (!currentStock) {
    return (
      <div className="py-16 text-center text-zinc-500">
        <p>Asset not found</p>
        <button onClick={() => setView('portfolio')} className="text-emerald-600 underline mt-2">
          Back to list
        </button>
      </div>
    );
  }

  const currencySymbol = settings.currency === 'NGN' ? '₦' : '$';
  const currencyRate = settings.currency === 'NGN' ? 1 : 0.00065;

  const formatMoney = (val: number) => {
    const converted = val * currencyRate;
    return `${currencySymbol}${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const isHalal = currentStock.halalStatus === 'Halal';

  // Filter transactions specific to this stock ticker
  const stockTransactions = transactions
    .filter(t => t.stockTicker === currentStock.ticker)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Dynamic portfolio allocation percentage
  const totalValueAllHoldings = holdings.reduce((sum, h) => {
    const s = stocks.find(st => st.ticker === h.stockTicker);
    return sum + (h.units * (s?.currentPrice || 0));
  }, 0);

  const allocationPercent = holding && totalValueAllHoldings > 0 
    ? ((holding.units * currentStock.currentPrice) / totalValueAllHoldings) * 100 
    : 0;

  // Render chart data from dynamic history service
  const chartData = historicalPrices.map(pt => ({
    date: pt.date,
    price: pt.close * currencyRate,
    volume: pt.volume
  }));

  const tabs: { id: DetailTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'financials', label: 'Financials & Earnings', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'valuation', label: 'Valuation Matrix', icon: <Scale className="w-4 h-4" /> },
    { id: 'history', label: 'Historical Prices', icon: <LineIcon className="w-4 h-4" /> },
    { id: 'dividends', label: 'Dividend Logs', icon: <Gift className="w-4 h-4" /> },
    { id: 'actions', label: 'Corporate Actions', icon: <Landmark className="w-4 h-4" /> },
    { id: 'news', label: 'News Engine', icon: <Newspaper className="w-4 h-4" /> },
    { id: 'ai', label: 'AI Intelligence', icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Back button and Meta */}
      <button 
        onClick={() => setView('portfolio')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Holdings
      </button>

      {/* Asset Core Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs">
        <div className="flex items-start gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-805 font-bold font-mono text-base text-zinc-800 dark:text-zinc-200">
            {currentStock.ticker.substring(0, 2)}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl md:text-2xl font-bold font-display text-zinc-950 dark:text-white">
                {currentStock.name}
              </h1>
              <span className="text-xs font-mono px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 rounded-lg">
                {currentStock.ticker}
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Sector: <span className="font-semibold text-zinc-700 dark:text-zinc-300">{currentStock.sector}</span> • Industry: <span className="font-semibold text-zinc-700 dark:text-zinc-300">{currentStock.industry}</span>
            </p>
          </div>
        </div>

        {/* Live and Halal Stats */}
        <div className="flex items-center gap-4.5 self-start lg:self-auto">
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">LIVE NGX PRICE</span>
            <div className="flex items-baseline gap-2">
              <span className="text-xl md:text-2xl font-bold font-mono text-zinc-950 dark:text-white">
                {formatMoney(currentStock.currentPrice)}
              </span>
              <span className={`inline-flex items-center text-xs font-semibold ${currentStock.change >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {currentStock.change >= 0 ? '+' : ''}{currentStock.changePercent.toFixed(2)}%
              </span>
            </div>
          </div>

          <div className="h-10 w-[1px] bg-zinc-250 dark:bg-zinc-800" />

          <div className="space-y-1">
            <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">SHARIAH AUDIT</span>
            <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full ${
              isHalal 
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50' 
                : 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border border-red-200/50'
            }`}>
              {isHalal ? '🌿 Halal Compliance' : '⚠️ Prohibited Asset'}
            </span>
          </div>
        </div>
      </div>

      {/* Shariah compliance reason banner */}
      <div className={`p-4 rounded-xl border flex gap-3 text-xs ${
        isHalal 
          ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-100/60 dark:border-emerald-900/20 text-emerald-800 dark:text-emerald-400' 
          : 'bg-red-50/50 dark:bg-red-950/10 border-red-100/60 dark:border-red-900/20 text-red-800 dark:text-red-400'
      }`}>
        {isHalal ? <Shield className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
        <div className="space-y-0.5">
          <span className="font-bold">Shariah Review Advisory Note</span>
          <p className="text-zinc-500 dark:text-zinc-400">{currentStock.halalReason}</p>
        </div>
      </div>

      {/* Sub-tab Navigation Rail */}
      <div className="flex overflow-x-auto gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2 scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border whitespace-nowrap cursor-pointer transition-all ${
              activeTab === tab.id
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Primary Tab Workspaces */}
      <div className="space-y-6">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Position summary & Business desc */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-5">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display border-b border-zinc-50 dark:border-zinc-800 pb-2.5">
                  Your Active Position Summary
                </h3>
                
                {holding ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-zinc-50 dark:bg-zinc-800/20 border border-zinc-100 dark:border-zinc-800 rounded-xl">
                        <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Units Owned</span>
                        <span className="text-base font-bold font-mono text-zinc-900 dark:text-white">
                          {holding.units.toLocaleString()}
                        </span>
                      </div>
                      <div className="p-3 bg-zinc-50 dark:bg-zinc-800/20 border border-zinc-100 dark:border-zinc-800 rounded-xl">
                        <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Average Cost</span>
                        <span className="text-base font-bold font-mono text-zinc-900 dark:text-white">
                          {formatMoney(holding.averageCost)}
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 bg-zinc-50 dark:bg-zinc-800/20 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-zinc-400 uppercase font-semibold">Cost Basis</span>
                        <span className="text-sm font-bold font-mono text-zinc-900 dark:text-white">
                          {formatMoney(holding.units * holding.averageCost)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center border-t border-zinc-100 dark:border-zinc-850 pt-2">
                        <span className="text-[10px] text-zinc-400 uppercase font-semibold">Market Value</span>
                        <span className="text-sm font-bold font-mono text-emerald-600 dark:text-emerald-400">
                          {formatMoney(holding.units * currentStock.currentPrice)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center border-t border-zinc-100 dark:border-zinc-850 pt-2">
                        <span className="text-[10px] text-zinc-400 uppercase font-semibold">Portfolio Allocation</span>
                        <span className="text-sm font-bold font-mono text-zinc-700 dark:text-zinc-300">
                          {allocationPercent.toFixed(1)}%
                        </span>
                      </div>
                    </div>

                    {/* Unrealized return math */}
                    {(() => {
                      const cost = holding.units * holding.averageCost;
                      const value = holding.units * currentStock.currentPrice;
                      const profit = value - cost;
                      const percent = cost > 0 ? (profit / cost) * 100 : 0;
                      return (
                        <div className={`p-3.5 rounded-xl border flex items-center justify-between text-xs ${
                          profit >= 0 
                            ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-800 dark:text-emerald-400' 
                            : 'bg-red-500/5 border-red-500/10 text-red-800 dark:text-red-400'
                        }`}>
                          <span className="font-semibold">Unrealised Gain/Loss</span>
                          <span className="font-bold font-mono">
                            {profit >= 0 ? '+' : ''}{percent.toFixed(2)}% ({formatMoney(profit)})
                          </span>
                        </div>
                      );
                    })()}
                  </div>
                ) : (
                  <div className="py-8 text-center text-zinc-400 space-y-3">
                    <Layers className="w-8 h-8 text-zinc-300 dark:text-zinc-700 mx-auto" />
                    <p className="text-xs font-semibold">No positions active yet.</p>
                    <p className="text-[10px] text-zinc-500">
                      You can add transactions from the Holdings Directory to log units.
                    </p>
                  </div>
                )}

                <div className="p-3.5 bg-zinc-50 dark:bg-zinc-850 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-1.5 text-xs">
                  <span className="font-semibold text-zinc-500 dark:text-zinc-400">Business Summary</span>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {currentStock.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Shariah compliance details & basic quick-performance */}
            <div className="lg:col-span-8 space-y-6">
              {/* Quick info cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-zinc-850 dark:text-white">
                    <BookOpen className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Amanah Investment Thesis</h4>
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Long-term capital compounder positioned within defensive sub-Saharan industries. This stock exhibits exceptionally low gearing levels, rendering it highly resilient against benchmark interest spikes and sovereign debt consolidations. Excellent fundamental support ensures stable dividends.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-zinc-850 dark:text-white">
                    <ThumbsUp className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Core Corporate Strengths</h4>
                  </div>
                  <ul className="text-[11px] text-zinc-500 dark:text-zinc-400 space-y-2 font-medium">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">1.</span>
                      <span>Ultra-low non-interest bearing liabilities, comfortably passing the 33% AAOIFI maximum ceiling.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">2.</span>
                      <span>Dominant sector pricing power driving steady organic revenue margins despite regional inflation.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Shariah audit card */}
              <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs">
                <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display border-b border-zinc-50 dark:border-zinc-800 pb-3 flex items-center gap-1.5">
                  <Shield className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
                  Full Shariah Audit Details (AAOIFI Standard)
                </h3>
                {currentStock.shariahComplianceDetails ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                    <div className="p-4 bg-zinc-50 dark:bg-zinc-850 rounded-xl space-y-1">
                      <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Debt to Equity</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold font-mono text-zinc-900 dark:text-white">
                          {currentStock.shariahComplianceDetails.debtToEquityRatio}%
                        </span>
                        <span className="text-[10px] text-zinc-500">Max: 33%</span>
                      </div>
                      <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden mt-2">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(currentStock.shariahComplianceDetails.debtToEquityRatio * 3, 100)}%` }} />
                      </div>
                    </div>

                    <div className="p-4 bg-zinc-50 dark:bg-zinc-850 rounded-xl space-y-1">
                      <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Interest Income</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold font-mono text-zinc-900 dark:text-white">
                          {currentStock.shariahComplianceDetails.interestIncomeRatio}%
                        </span>
                        <span className="text-[10px] text-zinc-500">Max: 5%</span>
                      </div>
                      <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden mt-2">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(currentStock.shariahComplianceDetails.interestIncomeRatio * 20, 100)}%` }} />
                      </div>
                    </div>

                    <div className="p-4 bg-zinc-50 dark:bg-zinc-850 rounded-xl space-y-1">
                      <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Liquid Cash / Assets</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold font-mono text-zinc-900 dark:text-white">
                          {currentStock.shariahComplianceDetails.cashAndInterestReceivablesRatio}%
                        </span>
                        <span className="text-[10px] text-zinc-500">Max: 33%</span>
                      </div>
                      <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden mt-2">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(currentStock.shariahComplianceDetails.cashAndInterestReceivablesRatio * 3, 100)}%` }} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-zinc-500 text-xs py-4">No detailed compliance audit stats are calculated for prohibited assets.</p>
                )}
                <div className="text-[10px] text-zinc-400 mt-4 flex items-center justify-between">
                  <span>Last Audit Cycle: {currentStock.shariahComplianceDetails?.lastAuditDate || 'N/A'}</span>
                  <span>Compliance Board: AAOIFI Advisory Desk</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FINANCIALS & EARNINGS */}
        {activeTab === 'financials' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {financialHighlights ? (
                <>
                  <div className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-1">
                    <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Total Revenue (FY)</span>
                    <span className="text-lg font-bold font-mono text-zinc-900 dark:text-white">{formatMoney(financialHighlights.revenue)}</span>
                  </div>
                  <div className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-1">
                    <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Net Income (FY)</span>
                    <span className="text-lg font-bold font-mono text-zinc-900 dark:text-white">{formatMoney(financialHighlights.netIncome)}</span>
                  </div>
                  <div className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-1">
                    <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Operating Margin</span>
                    <span className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400">{financialHighlights.operatingMargin}%</span>
                  </div>
                  <div className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-1">
                    <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Return on Equity (ROE)</span>
                    <span className="text-lg font-bold font-mono text-zinc-900 dark:text-white">{financialHighlights.roe}%</span>
                  </div>
                </>
              ) : (
                <div className="col-span-4 py-8 text-center text-zinc-400 text-xs">Loading Highlights...</div>
              )}
            </div>

            {/* Quarterly Reports Table */}
            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs">
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display border-b border-zinc-50 dark:border-zinc-800 pb-3 flex items-center gap-1.5">
                <FileText className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
                Quarterly Earnings & Results Statement
              </h3>
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-zinc-100 dark:border-zinc-850 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
                      <th className="py-2.5 px-2">Quarterly Period</th>
                      <th className="py-2.5 px-2 text-right">Revenue</th>
                      <th className="py-2.5 px-2 text-right">Net Income</th>
                      <th className="py-2.5 px-2 text-right">Operating Margin</th>
                      <th className="py-2.5 px-2 text-right">Gross Margin</th>
                      <th className="py-2.5 px-2 text-right">Diluted EPS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50 dark:divide-zinc-850/50">
                    {quarterlyReports.map((report, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50/40 dark:hover:bg-zinc-805 transition-colors">
                        <td className="py-3 px-2 font-bold text-zinc-850 dark:text-zinc-200">{report.period}</td>
                        <td className="py-3 px-2 text-right font-mono font-medium text-zinc-900 dark:text-white">{formatMoney(report.revenue)}</td>
                        <td className="py-3 px-2 text-right font-mono text-zinc-600 dark:text-zinc-400">{formatMoney(report.netIncome)}</td>
                        <td className="py-3 px-2 text-right font-mono text-emerald-600 dark:text-emerald-400">{report.operatingMargin}%</td>
                        <td className="py-3 px-2 text-right font-mono text-zinc-500">{report.grossMargin}%</td>
                        <td className="py-3 px-2 text-right font-mono font-bold text-zinc-805 dark:text-zinc-200">{currencySymbol}{report.eps.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Annual Audited Reports Table */}
            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs">
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display border-b border-zinc-50 dark:border-zinc-800 pb-3 flex items-center gap-1.5">
                <Landmark className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
                Annual Audited Reports & Balance Sheet Highlights
              </h3>
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-zinc-100 dark:border-zinc-850 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
                      <th className="py-2.5 px-2">Fiscal Year</th>
                      <th className="py-2.5 px-2 text-right">Revenue</th>
                      <th className="py-2.5 px-2 text-right">Net Income</th>
                      <th className="py-2.5 px-2 text-right">Total Assets</th>
                      <th className="py-2.5 px-2 text-right">Total Liabilities</th>
                      <th className="py-2.5 px-2 text-right">Auditor Opinion</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50 dark:divide-zinc-850/50">
                    {annualReports.map((report, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50/40 dark:hover:bg-zinc-805 transition-colors">
                        <td className="py-3 px-2 font-bold text-zinc-850 dark:text-zinc-200">{report.year}</td>
                        <td className="py-3 px-2 text-right font-mono font-medium text-zinc-900 dark:text-white">{formatMoney(report.revenue)}</td>
                        <td className="py-3 px-2 text-right font-mono text-zinc-600 dark:text-zinc-400">{formatMoney(report.netIncome)}</td>
                        <td className="py-3 px-2 text-right font-mono text-zinc-500">{formatMoney(report.totalAssets)}</td>
                        <td className="py-3 px-2 text-right font-mono text-zinc-500">{formatMoney(report.totalLiabilities)}</td>
                        <td className="py-3 px-2 text-right text-emerald-600 font-bold">{report.auditOpinion}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: VALUATION MATRIX */}
        {activeTab === 'valuation' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display border-b border-zinc-50 dark:border-zinc-800 pb-3 flex items-center gap-1.5">
                <Scale className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
                Bloomberg Valuation Multiples
              </h3>
              <div className="space-y-3.5 text-xs font-mono">
                <div className="flex justify-between border-b border-zinc-50 dark:border-zinc-800 pb-2">
                  <span className="text-zinc-400">P/E Ratio:</span>
                  <span className="font-bold text-zinc-850 dark:text-white">{currentStock.peRatio?.toFixed(2) || '—'}x</span>
                </div>
                <div className="flex justify-between border-b border-zinc-50 dark:border-zinc-800 pb-2">
                  <span className="text-zinc-400">Dividend Yield:</span>
                  <span className="font-bold text-emerald-600">{currentStock.dividendYield?.toFixed(2) || '0.00'}%</span>
                </div>
                <div className="flex justify-between border-b border-zinc-50 dark:border-zinc-800 pb-2">
                  <span className="text-zinc-400">Market Capitalization:</span>
                  <span className="font-bold text-zinc-850 dark:text-white">{formatMoney(currentStock.marketCap)}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-50 dark:border-zinc-800 pb-2">
                  <span className="text-zinc-400">Outstanding Shares:</span>
                  <span className="font-bold text-zinc-500">{currentStock.outstandingShares?.toLocaleString() || '—'}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-50 dark:border-zinc-800 pb-2">
                  <span className="text-zinc-400">52-Week Range:</span>
                  <span className="font-bold text-zinc-850 dark:text-white">
                    {formatMoney(currentStock['52WeekLow'])} - {formatMoney(currentStock['52WeekHigh'])}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display border-b border-zinc-50 dark:border-zinc-800 pb-3 flex items-center gap-1.5">
                <InfoIcon className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
                Valuation Analysis & Multiples Thesis
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Compared to global emerging market peers, this equity displays high capital efficiency ratios with stable free cash flow yields. The stock currently trades at a valuation range that aligns with typical defensive industrial and agricultural sectors inside Nigeria. Shariah asset guidelines constrain leverage, ensuring low default risk and resilient book values.
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: HISTORICAL PRICES */}
        {activeTab === 'history' && (
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-50 dark:border-zinc-800 pb-4">
              <div>
                <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display">
                  Interactive Price Chart Tracker
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Daily simulated price fluctuation tracks on the Nigerian Exchange (NGX)
                </p>
              </div>
              
              {/* Range Selector */}
              <div className="flex flex-wrap gap-1 bg-zinc-100 dark:bg-zinc-850 p-1 rounded-lg w-fit">
                {(['1D', '1W', '1M', '3M', '6M', '1Y', '5Y', 'Max'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setHistoryRange(r)}
                    className={`px-2.5 py-1 text-[10px] font-bold rounded-md cursor-pointer transition-colors ${
                      historyRange === r
                        ? 'bg-emerald-600 text-white'
                        : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {chartData.length > 0 ? (
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorHistoryPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#f1f1f1" vertical={false} />
                    <XAxis 
                      dataKey="date" 
                      stroke="#888888" 
                      fontSize={9} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="#888888" 
                      fontSize={9} 
                      tickLine={false} 
                      axisLine={false} 
                      domain={['auto', 'auto']}
                      tickFormatter={(val) => `${currencySymbol}${val.toLocaleString()}`}
                    />
                    <Tooltip 
                      formatter={(value: number) => [`${currencySymbol}${value.toFixed(2)}`, 'Price']}
                      contentStyle={{
                        backgroundColor: '#18181b',
                        borderColor: '#27272a',
                        color: '#ffffff',
                        borderRadius: '10px',
                        fontSize: '11px',
                        fontFamily: 'monospace'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="price" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorHistoryPrice)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="py-12 text-center text-zinc-400 text-xs">Generating Interactive Price Curve...</div>
            )}
          </div>
        )}

        {/* TAB 5: DIVIDEND LOGS */}
        {activeTab === 'dividends' && (
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-zinc-50 dark:border-zinc-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display flex items-center gap-1.5">
                  <Gift className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
                  Dividend Yield History & Purification Profile
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Ex-Date, payment details, and purification recommendations for Shariah compliance
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-zinc-50 dark:bg-zinc-850 rounded-xl space-y-1">
                <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Dividend Yield</span>
                <span className="text-xl font-bold font-mono text-zinc-900 dark:text-white">{currentStock.dividendYield?.toFixed(2) || '0.00'}%</span>
              </div>
              <div className="p-4 bg-zinc-50 dark:bg-zinc-850 rounded-xl space-y-1">
                <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Reinvestment Score</span>
                <span className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">88/100 (High Quality)</span>
              </div>
              <div className="p-4 bg-zinc-50 dark:bg-zinc-850 rounded-xl space-y-1">
                <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Recommended Purification Ratio</span>
                <span className="text-xl font-bold font-mono text-amber-600 dark:text-amber-400">1.35% of payout</span>
              </div>
            </div>

            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-zinc-100 dark:border-zinc-850 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
                    <th className="py-2.5 px-2">Ex-Dividend Date</th>
                    <th className="py-2.5 px-2">Payment Date</th>
                    <th className="py-2.5 px-2 text-right">Amount</th>
                    <th className="py-2.5 px-2 text-right">Yield</th>
                    <th className="py-2.5 px-2 text-right">Growth Rate</th>
                    <th className="py-2.5 px-2 text-center">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50 dark:divide-zinc-850/50">
                  {dividendHistory.map((div, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/40 dark:hover:bg-zinc-805 transition-colors">
                      <td className="py-3 px-2 font-mono text-zinc-400">{div.exDate}</td>
                      <td className="py-3 px-2 font-mono text-zinc-400">{div.paymentDate}</td>
                      <td className="py-3 px-2 text-right font-mono font-bold text-zinc-900 dark:text-white">{formatMoney(div.amount)}</td>
                      <td className="py-3 px-2 text-right font-mono text-emerald-600 dark:text-emerald-400">{div.yieldPercent}%</td>
                      <td className="py-3 px-2 text-right font-mono text-zinc-500">+{div.growthPercent}%</td>
                      <td className="py-3 px-2 text-center">
                        <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-[10px] rounded-full text-zinc-500 font-bold">{div.type}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: CORPORATE ACTIONS */}
        {activeTab === 'actions' && (
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display border-b border-zinc-50 dark:border-zinc-800 pb-3 flex items-center gap-1.5">
              <Landmark className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
              Corporate Announcements & Board Updates
            </h3>
            {corporateActions.length > 0 ? (
              <div className="space-y-4 pt-2">
                {corporateActions.map((act) => (
                  <div key={act.id} className="p-4 bg-zinc-50 dark:bg-zinc-850 rounded-xl space-y-2 border border-zinc-100 dark:border-zinc-800/60">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-md">
                        {act.type}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400">{act.date}</span>
                    </div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{act.title}</h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{act.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-zinc-400 text-xs py-4 text-center">No major corporate actions pending in this quarter.</p>
            )}
          </div>
        )}

        {/* TAB 7: NEWS ENGINE */}
        {activeTab === 'news' && (
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display border-b border-zinc-50 dark:border-zinc-800 pb-3 flex items-center gap-1.5">
              <Newspaper className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
              Amanah Market News & Intelligence Feeds
            </h3>
            <div className="space-y-4 pt-2">
              {newsItems.map((item) => (
                <div key={item.id} className="p-4 bg-zinc-50/50 dark:bg-zinc-850/20 rounded-xl border border-zinc-100 dark:border-zinc-800/80 space-y-2 hover:border-emerald-500/20 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-zinc-400 font-mono">{item.source} • {item.date}</span>
                    <span className={`inline-flex items-center text-[10px] font-bold ${item.sentiment === 'Bullish' ? 'text-emerald-600' : 'text-zinc-500'}`}>
                      {item.sentiment} (Impact: {item.impactScore}/10)
                    </span>
                  </div>
                  <h4 className="font-bold text-xs text-zinc-900 dark:text-white">{item.title}</h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: AI INTELLIGENCE */}
        {activeTab === 'ai' && (
          <div className="space-y-6">
            <h2 className="text-base font-bold font-display text-zinc-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
              Amanah AI Modules (Phase 4 Standby)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* AI Recommendation */}
              <div className="p-5 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-150 dark:border-zinc-800/80 rounded-2xl relative overflow-hidden group">
                <span className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-md">
                  Coming Soon
                </span>
                <div className="space-y-3">
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl w-fit">
                    <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h4 className="font-semibold text-zinc-950 dark:text-white text-sm">
                    AI Recommendation Engine
                  </h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Will output buy/sell/hold ratings with strict justification regarding Shariah purification limits, asset strength, and momentum signals.
                  </p>
                  {currentStock.recommendation && (
                    <div className="p-2.5 bg-zinc-100 dark:bg-zinc-800/40 rounded-lg text-[10px] font-mono text-zinc-500">
                      <span className="font-bold text-zinc-700 dark:text-zinc-300">Sandbox Preview:</span> Rated "{currentStock.recommendation}" ({currentStock.sentiment})
                    </div>
                  )}
                </div>
              </div>

              {/* Recovery Intelligence Placeholder */}
              <div className="p-5 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-150 dark:border-zinc-800/80 rounded-2xl relative overflow-hidden group">
                <span className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-md">
                  Coming Soon
                </span>
                <div className="space-y-3">
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl w-fit">
                    <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h4 className="font-semibold text-zinc-950 dark:text-white text-sm">
                    Recovery Intelligence Engine
                  </h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Will calculate probabilistic metrics and recovery horizons for lagging or consolidation stocks on the NGX.
                  </p>
                  {currentStock.recoveryScore && (
                    <div className="p-2.5 bg-zinc-100 dark:bg-zinc-800/40 rounded-lg text-[10px] font-mono text-zinc-500 flex justify-between">
                      <span>Forecast Turnaround Score:</span>
                      <span className="font-bold text-emerald-600">{currentStock.recoveryScore}/100</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Shariah Investment Committee */}
              <div className="p-5 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-150 dark:border-zinc-800/80 rounded-2xl relative overflow-hidden group">
                <span className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-md">
                  Coming Soon
                </span>
                <div className="space-y-3">
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl w-fit">
                    <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h4 className="font-semibold text-zinc-950 dark:text-white text-sm">
                    AI Investment Committee
                  </h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Multi-agent framework. Simulates a board of Islamic investment analysts arguing opposite sides of the buy/sell thesis.
                  </p>
                </div>
              </div>

              {/* Catalyst Score Placeholder */}
              <div className="p-5 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-150 dark:border-zinc-800/80 rounded-2xl relative overflow-hidden group">
                <span className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-md">
                  Coming Soon
                </span>
                <div className="space-y-3">
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl w-fit">
                    <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h4 className="font-semibold text-zinc-950 dark:text-white text-sm">
                    Catalyst Score Index
                  </h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Live news scraping, central bank interest policy impacts, and corporate governance filings analyzed in real-time.
                  </p>
                </div>
              </div>

              {/* Smart Averaging Coach */}
              <div className="p-5 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-150 dark:border-zinc-800/80 rounded-2xl relative overflow-hidden group">
                <span className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-md">
                  Coming Soon
                </span>
                <div className="space-y-3">
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl w-fit">
                    <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h4 className="font-semibold text-zinc-950 dark:text-white text-sm">
                    Smart Averaging Coach
                  </h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Will calculate optimal 'buying the dip' tranches based on Fibonacci supports and Shariah safety ratios.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Position Specific Transaction Ledger */}
      <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-50 dark:border-zinc-800 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display">
              Asset Specific Ledger history
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Complete transactions logged under the ticker {currentStock.ticker}
            </p>
          </div>
          <span className="text-[11px] font-mono text-zinc-400">{stockTransactions.length} events recorded</span>
        </div>

        {stockTransactions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-850 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
                  <th className="py-2 px-1">Date</th>
                  <th className="py-2 px-1">Action Type</th>
                  <th className="py-2 px-1 text-right">Shares</th>
                  <th className="py-2 px-1 text-right">Price</th>
                  <th className="py-2 px-1 text-right">Broker Fees</th>
                  <th className="py-2 px-1 text-right">Position Effect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50 dark:divide-zinc-850/50">
                {stockTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-zinc-50/40 dark:hover:bg-zinc-805 transition-colors">
                    <td className="py-2.5 px-1 font-mono text-zinc-400">{tx.date}</td>
                    <td className="py-2.5 px-1">
                      <span className={`inline-flex items-center px-1.5 py-0.5 text-[9px] font-bold rounded-xs
                        ${tx.type === 'BUY' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50' : 
                          tx.type === 'SELL' ? 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border border-red-200/50' :
                          tx.type === 'DIVIDEND' ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border border-amber-200/50' :
                          'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-350'}`}
                      >
                        {tx.type}
                      </span>
                    </td>
                    <td className="py-2.5 px-1 text-right font-mono text-zinc-600 dark:text-zinc-400">{tx.quantity.toLocaleString()}</td>
                    <td className="py-2.5 px-1 text-right font-mono font-bold text-zinc-800 dark:text-zinc-200">{formatMoney(tx.price)}</td>
                    <td className="py-2.5 px-1 text-right font-mono text-zinc-400">{tx.fees > 0 ? formatMoney(tx.fees) : '—'}</td>
                    <td className="py-2.5 px-1 text-right text-[11px] text-zinc-500 leading-relaxed max-w-[200px] truncate">{tx.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-4 text-center text-zinc-400 text-xs">No transaction history found. Positions populated via transaction ledger.</p>
        )}
      </div>
    </div>
  );
}
