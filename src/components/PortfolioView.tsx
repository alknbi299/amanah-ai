/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { Stock, Holding } from '../types';
import { 
  Search, Shield, AlertTriangle, CheckCircle, Edit3, Plus, 
  ArrowUpRight, Info, BookOpen, Layers, DollarSign 
} from 'lucide-react';

interface PortfolioViewProps {
  onAddPosition: () => void;
  onEditPosition: (ticker: string) => void;
}

export default function PortfolioView({ onAddPosition, onEditPosition }: PortfolioViewProps) {
  const { holdings, stocks, settings, setView, getPortfolioStats } = usePortfolioStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [complianceFilter, setComplianceFilter] = useState<'All' | 'Halal' | 'Non-Halal'>('All');
  const [activeTab, setActiveTab] = useState<'holdings' | 'directory'>('holdings');

  const stats = getPortfolioStats();
  const currencySymbol = settings.currency === 'NGN' ? '₦' : '$';
  const currencyRate = settings.currency === 'NGN' ? 1 : 0.00065;

  const formatMoney = (val: number) => {
    const converted = val * currencyRate;
    return `${currencySymbol}${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // Filter stocks based on search and compliance filters
  const filteredStocks = stocks.filter((stock) => {
    const matchesSearch = 
      stock.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.sector.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCompliance = 
      complianceFilter === 'All' || 
      (complianceFilter === 'Halal' && stock.halalStatus === 'Halal') ||
      (complianceFilter === 'Non-Halal' && stock.halalStatus === 'Non-Halal');

    return matchesSearch && matchesCompliance;
  });

  // Filter active holdings
  const filteredHoldings = holdings.map((h) => {
    const stock = stocks.find((s) => s.ticker === h.stockTicker);
    return { holding: h, stock };
  }).filter(({ holding, stock }) => {
    if (!stock) return false;
    const matchesSearch = 
      stock.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCompliance = 
      complianceFilter === 'All' || 
      (complianceFilter === 'Halal' && stock.halalStatus === 'Halal') ||
      (complianceFilter === 'Non-Halal' && stock.halalStatus === 'Non-Halal');

    return matchesSearch && matchesCompliance;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-zinc-950 dark:text-white">
            Halal Equity Holdings
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400">
            Monitor and audit permissible equities listed on the Nigerian Exchange (NGX)
          </p>
        </div>
        <button
          onClick={onAddPosition}
          className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-xs transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Asset
        </button>
      </div>

      {/* Quick Summary Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl text-xs">
        <div className="space-y-1 p-2">
          <span className="text-zinc-400 font-semibold dark:text-zinc-500">PORTFOLIO MARKET VALUATION</span>
          <div className="text-base font-bold font-mono text-zinc-900 dark:text-white">
            {formatMoney(stats.totalValue)}
          </div>
        </div>
        <div className="space-y-1 p-2 border-t sm:border-t-0 sm:border-l border-zinc-200 dark:border-zinc-800">
          <span className="text-zinc-400 font-semibold dark:text-zinc-500">SHARIAH AUDIT STATUS</span>
          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
            100% Permissible Holdings
          </div>
        </div>
        <div className="space-y-1 p-2 border-t sm:border-t-0 sm:border-l border-zinc-200 dark:border-zinc-800">
          <span className="text-zinc-400 font-semibold dark:text-zinc-500">PURIFICATION REQUIREMENT</span>
          <div className="text-base font-semibold font-mono text-amber-600 dark:text-amber-400">
            {formatMoney(stats.totalValue * 0.0135)} <span className="text-[10px] text-zinc-400 font-sans">(1.35% Avg)</span>
          </div>
        </div>
      </div>

      {/* Directory Tab Controls & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
        {/* Tab Controls */}
        <div className="flex bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-xl self-start">
          <button
            onClick={() => setActiveTab('holdings')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'holdings'
                ? 'bg-white dark:bg-zinc-900 shadow-xs text-zinc-950 dark:text-white'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900'
            }`}
          >
            My Holdings ({holdings.length})
          </button>
          <button
            onClick={() => setActiveTab('directory')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'directory'
                ? 'bg-white dark:bg-zinc-900 shadow-xs text-zinc-950 dark:text-white'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900'
            }`}
          >
            NGX Shariah Directory ({stocks.length})
          </button>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Search box */}
          <div className="relative flex-1 md:w-64 max-w-md">
            <Search className="absolute left-3.5 top-2.5 w-4.5 h-4.5 text-zinc-400" />
            <input
              type="text"
              placeholder="Search ticker, name, sector..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-hidden dark:text-white transition-all"
            />
          </div>

          {/* Compliance filter */}
          <div className="flex gap-1.5 p-1 bg-zinc-100/50 dark:bg-zinc-800/40 border border-zinc-200/40 dark:border-zinc-800/40 rounded-xl text-[11px] font-medium">
            <button
              onClick={() => setComplianceFilter('All')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${complianceFilter === 'All' ? 'bg-white dark:bg-zinc-900 shadow-xs text-zinc-950 dark:text-white' : 'text-zinc-500 dark:text-zinc-400'}`}
            >
              All
            </button>
            <button
              onClick={() => setComplianceFilter('Halal')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${complianceFilter === 'Halal' ? 'bg-white dark:bg-zinc-900 shadow-xs text-emerald-600 dark:text-emerald-400' : 'text-zinc-500 dark:text-zinc-400'}`}
            >
              🌿 Halal
            </button>
            <button
              onClick={() => setComplianceFilter('Non-Halal')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${complianceFilter === 'Non-Halal' ? 'bg-white dark:bg-zinc-900 shadow-xs text-red-600 dark:text-red-400' : 'text-zinc-500 dark:text-zinc-400'}`}
            >
              ⚠️ Prohibited
            </button>
          </div>
        </div>
      </div>

      {/* Main Views */}
      {activeTab === 'holdings' ? (
        /* MY HOLDINGS TAB */
        <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl shadow-xs overflow-hidden">
          {filteredHoldings.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800 text-[10px] font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider bg-zinc-50/50 dark:bg-zinc-900/50">
                    <th className="py-3 px-4">Company</th>
                    <th className="py-3 px-2 text-right">Units</th>
                    <th className="py-3 px-2 text-right">Avg Cost</th>
                    <th className="py-3 px-2 text-right">Live Price</th>
                    <th className="py-3 px-2 text-right">Market Value</th>
                    <th className="py-3 px-2 text-right">Allocation</th>
                    <th className="py-3 px-2 text-right">Profit / Loss</th>
                    <th className="py-3 px-4 text-center">Compliance</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50 dark:divide-zinc-850 text-xs">
                  {filteredHoldings.map(({ holding, stock }) => {
                    if (!stock) return null;

                    const marketValue = holding.units * stock.currentPrice;
                    const totalCost = holding.units * holding.averageCost;
                    const pl = marketValue - totalCost;
                    const plPercent = totalCost > 0 ? (pl / totalCost) * 100 : 0;
                    const allocationPercent = stats.totalValue > 0 ? (marketValue / stats.totalValue) * 100 : 0;

                    return (
                      <tr 
                        key={holding.stockTicker}
                        className="hover:bg-zinc-50/40 dark:hover:bg-zinc-800/20 transition-colors group cursor-pointer"
                        onClick={() => setView('holding-detail', stock.ticker)}
                      >
                        <td className="py-4.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 font-semibold font-mono text-[11px] text-zinc-600 dark:text-zinc-350 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-950 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-all">
                              {stock.ticker.substring(0, 2)}
                            </div>
                            <div>
                              <div className="font-semibold text-zinc-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                {stock.ticker}
                              </div>
                              <div className="text-[10px] text-zinc-500 dark:text-zinc-400 font-sans">
                                {stock.sector}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4.5 px-2 text-right font-mono text-zinc-800 dark:text-zinc-350">
                          {holding.units.toLocaleString()}
                        </td>
                        <td className="py-4.5 px-2 text-right font-mono text-zinc-500 dark:text-zinc-400">
                          {formatMoney(holding.averageCost)}
                        </td>
                        <td className="py-4.5 px-2 text-right font-mono text-zinc-900 dark:text-white font-medium">
                          {formatMoney(stock.currentPrice)}
                        </td>
                        <td className="py-4.5 px-2 text-right font-mono text-zinc-900 dark:text-white font-semibold">
                          {formatMoney(marketValue)}
                        </td>
                        <td className="py-4.5 px-2 text-right font-mono text-zinc-500">
                          {allocationPercent.toFixed(1)}%
                        </td>
                        <td className="py-4.5 px-2 text-right font-mono">
                          <div className={`font-semibold ${pl >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                            {pl >= 0 ? '+' : ''}{formatMoney(pl)}
                          </div>
                          <div className={`text-[10px] font-medium ${pl >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                            {pl >= 0 ? '+' : ''}{plPercent.toFixed(1)}%
                          </div>
                        </td>
                        <td className="py-4.5 px-4 text-center">
                          <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-900/50 rounded-full">
                            🌿 {stock.halalStatus}
                          </span>
                        </td>
                        <td className="py-4.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => onEditPosition(stock.ticker)}
                            className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
                            title="Edit holding details"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-16 text-center space-y-4">
              <Layers className="w-10 h-10 text-zinc-300 dark:text-zinc-700 mx-auto" />
              <div>
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">No active holdings found</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                  Try adjusting your filters or add your first stock position by clicking "Add Asset".
                </p>
              </div>
              <button
                onClick={onAddPosition}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Initial Stock
              </button>
            </div>
          )}
        </div>
      ) : (
        /* GENERAL DIRECTORY TAB */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStocks.map((stock) => {
            const isHalal = stock.halalStatus === 'Halal';
            const isHeld = holdings.some((h) => h.stockTicker === stock.ticker);
            
            return (
              <div 
                key={stock.ticker}
                onClick={() => setView('holding-detail', stock.ticker)}
                className={`p-5 bg-white dark:bg-zinc-900 border ${isHeld ? 'border-emerald-500/40 dark:border-emerald-900/40 bg-emerald-500/10' : 'border-zinc-200 dark:border-zinc-800'} hover:border-zinc-300 dark:hover:border-zinc-700 rounded-2xl shadow-xs transition-all cursor-pointer flex flex-col justify-between group`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-150 dark:bg-zinc-800 font-bold font-mono text-xs text-zinc-700 dark:text-zinc-300">
                        {stock.ticker.substring(0, 2)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-zinc-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {stock.ticker}
                        </h4>
                        <span className="text-[10px] text-zinc-400">{stock.sector}</span>
                      </div>
                    </div>
                    
                    <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-semibold rounded-full ${
                      isHalal 
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-100/60 dark:border-emerald-900/40' 
                        : 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border border-red-100/60 dark:border-red-900/40'
                    }`}>
                      {isHalal ? '🌿 Halal' : '⚠️ Prohibited'}
                    </span>
                  </div>

                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                    {stock.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-850 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-zinc-400 uppercase tracking-wider block">LIVE PRICE</span>
                    <span className="font-mono text-xs font-bold text-zinc-900 dark:text-white">
                      {formatMoney(stock.currentPrice)}
                    </span>
                  </div>

                  <button className="text-xs text-zinc-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 font-semibold inline-flex items-center gap-1 transition-colors">
                    Analyze <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
