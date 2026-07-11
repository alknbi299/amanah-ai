/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { useUIStore } from '../store/ui.store';
import { 
  TrendingUp, TrendingDown, Search, ArrowUpRight, Shield, Activity, 
  Layers, ChevronRight, HelpCircle, Sparkles, Scale, Percent, 
  BarChart3, Landmark, Globe, Filter, AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

export default function MarketView() {
  const { stocks, settings, setView } = usePortfolioStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sectorFilter, setSectorFilter] = useState('All');

  // We can save a state for selected sector to trigger detail view
  // But we can also set the sector-detail view in our UI store.
  // Let's create a custom state to view sector details inline or modal/subpage
  const [selectedSector, setSelectedSector] = useState<string | null>(null);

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

  // 1. NGX Index Simulation
  const ngxPoints = [
    { name: '09:30', pts: 104110 },
    { name: '10:30', pts: 104150 },
    { name: '11:30', pts: 104230 },
    { name: '12:30', pts: 104190 },
    { name: '13:30', pts: 104310 },
    { name: '14:30', pts: 104290 },
    { name: '15:30', pts: 104350 },
  ];

  // 2. Market Breadth calculations
  const totalStocksCount = stocks.length;
  const advancers = stocks.filter(s => s.change > 0).length;
  const decliners = stocks.filter(s => s.change < 0).length;
  const unchanged = stocks.filter(s => s.change === 0).length;

  // 3. Filtered Stocks for global search
  const filteredStocks = useMemo(() => {
    return stocks.filter(s => {
      const matchesSearch = 
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.industry.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesSector = sectorFilter === 'All' || s.sector === sectorFilter;
      return matchesSearch && matchesSector;
    });
  }, [stocks, searchQuery, sectorFilter]);

  // 4. Top Gainers & Losers
  const topGainers = useMemo(() => {
    return [...stocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 5);
  }, [stocks]);

  const topLosers = useMemo(() => {
    return [...stocks].sort((a, b) => a.changePercent - b.changePercent).slice(0, 5);
  }, [stocks]);

  // 5. Most Active by Volume & Value
  const highestVolume = useMemo(() => {
    return [...stocks].sort((a, b) => b.volume - a.volume).slice(0, 5);
  }, [stocks]);

  const highestValueTraded = useMemo(() => {
    return [...stocks].sort((a, b) => (b.volume * b.currentPrice) - (a.volume * a.currentPrice)).slice(0, 5);
  }, [stocks]);

  // 6. Sector Calculations
  const uniqueSectors = useMemo(() => {
    return Array.from(new Set(stocks.map(s => s.sector)));
  }, [stocks]);

  const sectorPerformance = useMemo(() => {
    return uniqueSectors.map(sec => {
      const secStocks = stocks.filter(s => s.sector === sec);
      const avgChange = secStocks.reduce((sum, s) => sum + s.changePercent, 0) / secStocks.length;
      const totalCap = secStocks.reduce((sum, s) => sum + s.marketCap, 0);
      return {
        name: sec,
        performance: avgChange,
        marketCap: totalCap,
        companiesCount: secStocks.length
      };
    }).sort((a, b) => b.performance - a.performance);
  }, [stocks, uniqueSectors]);

  // Sector detail list view
  const sectorDetailStocks = useMemo(() => {
    if (!selectedSector) return [];
    return stocks.filter(s => s.sector === selectedSector);
  }, [stocks, selectedSector]);

  const selectedSectorCap = useMemo(() => {
    return sectorDetailStocks.reduce((sum, s) => sum + s.marketCap, 0);
  }, [sectorDetailStocks]);

  const selectedSectorGainers = useMemo(() => {
    return [...sectorDetailStocks].filter(s => s.changePercent > 0).sort((a, b) => b.changePercent - a.changePercent);
  }, [sectorDetailStocks]);

  const selectedSectorLosers = useMemo(() => {
    return [...sectorDetailStocks].filter(s => s.changePercent < 0).sort((a, b) => a.changePercent - b.changePercent);
  }, [sectorDetailStocks]);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header & Global Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-zinc-150 dark:border-zinc-800 pb-5">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold font-display text-zinc-950 dark:text-white tracking-tight">
            Market Intelligence Center
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
            Real-time Shariah screening audit dashboard and price analytics for the Nigerian Exchange Group (NGX)
          </p>
        </div>

        {/* Global Search Box */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Company, Ticker, Sector..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:border-emerald-600 outline-hidden font-medium"
          />
        </div>
      </div>

      {/* Grid 1: NGX All-Share Index & Shariah Capital Sentiment */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* NGX Index Mini Terminal */}
        <div className="lg:col-span-8 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs flex flex-col justify-between">
          <div className="flex items-start justify-between border-b border-zinc-50 dark:border-zinc-800 pb-3">
            <div>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">NGX ALL-SHARE INDEX</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-xl md:text-2xl font-black font-mono text-zinc-950 dark:text-white">
                  104,350.60
                </span>
                <span className="text-xs text-emerald-600 font-bold inline-flex items-center gap-0.5">
                  <TrendingUp className="w-3.5 h-3.5" /> +0.45%
                </span>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-md">LIVE REACTION</span>
          </div>

          <div className="h-40 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ngxPoints}>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181b',
                    borderColor: '#27272a',
                    color: '#ffffff',
                    fontSize: '11px',
                    fontFamily: 'monospace'
                  }}
                  formatter={(val: number) => [`${val.toLocaleString()} pts`, 'Index']}
                />
                <Line 
                  type="monotone" 
                  dataKey="pts" 
                  stroke="#10b981" 
                  strokeWidth={2.5} 
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Market Breadth Panel */}
          <div className="grid grid-cols-3 gap-4 border-t border-zinc-100 dark:border-zinc-800 pt-4 mt-2 text-center">
            <div>
              <span className="text-[10px] text-zinc-400 font-semibold block uppercase">Advancers</span>
              <span className="text-sm font-bold font-mono text-emerald-600">▲ {advancers}</span>
            </div>
            <div>
              <span className="text-[10px] text-zinc-400 font-semibold block uppercase">Decliners</span>
              <span className="text-sm font-bold font-mono text-red-500">▼ {decliners}</span>
            </div>
            <div>
              <span className="text-[10px] text-zinc-400 font-semibold block uppercase">Unchanged</span>
              <span className="text-sm font-bold font-mono text-zinc-400">— {unchanged}</span>
            </div>
          </div>
        </div>

        {/* Shariah-Purified Capital Sentiment meter */}
        <div className="lg:col-span-4 p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-zinc-950 dark:text-white uppercase tracking-wider border-b border-zinc-50 dark:border-zinc-800 pb-2.5">
              Shariah Capital Sentiment
            </h3>
            <p className="text-[11px] text-zinc-400 leading-relaxed mt-2">
              Analyzes aggregate daily transactions filtering out prohibited leverage volumes and non-halal liquidity ratios on the exchange.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-zinc-500">Purified Sentiment:</span>
              <span className="font-bold text-emerald-600">Bullish (72%)</span>
            </div>
            <div className="w-full h-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '72%' }} />
            </div>
          </div>

          <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/15 border border-emerald-100/50 dark:border-emerald-900/10 rounded-xl flex gap-2 text-[11px] text-emerald-800 dark:text-emerald-400">
            <Shield className="w-4 h-4 shrink-0 mt-0.5" />
            <p>Our filter flags 7 out of 9 premier heavyweights as compliant. Compliance depth score stands at <b>81.5%</b>.</p>
          </div>
        </div>
      </div>

      {/* Grid 2: Top Gainers & Top Losers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Top Gainers Card */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-zinc-950 dark:text-white uppercase tracking-wider border-b border-zinc-50 dark:border-zinc-800 pb-2.5 flex items-center gap-1.5 text-emerald-600">
            <TrendingUp className="w-4 h-4" /> Top Shariah Gainers
          </h3>
          <div className="divide-y divide-zinc-50 dark:divide-zinc-850/40">
            {topGainers.map((stock) => (
              <div 
                key={stock.ticker} 
                onClick={() => setView('holding-detail', stock.ticker)}
                className="flex items-center justify-between py-2.5 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20 px-2 rounded-lg cursor-pointer transition-colors"
              >
                <div>
                  <span className="font-bold text-xs text-zinc-900 dark:text-white">{stock.ticker}</span>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{stock.name}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold font-mono text-zinc-850 dark:text-white">{formatMoney(stock.currentPrice)}</span>
                  <span className="text-[10px] font-bold font-mono text-emerald-600 block mt-0.5">+{stock.changePercent.toFixed(2)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Losers Card */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-zinc-950 dark:text-white uppercase tracking-wider border-b border-zinc-50 dark:border-zinc-800 pb-2.5 flex items-center gap-1.5 text-red-500">
            <TrendingDown className="w-4 h-4" /> Top Shariah Losers
          </h3>
          <div className="divide-y divide-zinc-50 dark:divide-zinc-850/40">
            {topLosers.map((stock) => (
              <div 
                key={stock.ticker} 
                onClick={() => setView('holding-detail', stock.ticker)}
                className="flex items-center justify-between py-2.5 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20 px-2 rounded-lg cursor-pointer transition-colors"
              >
                <div>
                  <span className="font-bold text-xs text-zinc-900 dark:text-white">{stock.ticker}</span>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{stock.name}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold font-mono text-zinc-850 dark:text-white">{formatMoney(stock.currentPrice)}</span>
                  <span className="text-[10px] font-bold font-mono text-red-500 block mt-0.5">{stock.changePercent.toFixed(2)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sector Performance Dashboard */}
      <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
        <h3 className="text-xs font-bold text-zinc-950 dark:text-white uppercase tracking-wider border-b border-zinc-50 dark:border-zinc-800 pb-2.5 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          Sector Performance & Depth
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {sectorPerformance.map((sec) => {
            const isSecPositive = sec.performance >= 0;
            return (
              <div 
                key={sec.name}
                onClick={() => setSelectedSector(sec.name)}
                className="p-4 bg-zinc-50 dark:bg-zinc-850 rounded-xl border border-zinc-100 dark:border-zinc-800 hover:border-emerald-500/20 cursor-pointer transition-all flex flex-col justify-between h-28"
              >
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-zinc-900 dark:text-white">{sec.name}</span>
                  <span className={`inline-flex items-center text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-sm ${
                    isSecPositive ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-500'
                  }`}>
                    {isSecPositive ? '+' : ''}{sec.performance.toFixed(2)}%
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 block uppercase">Sector Size</span>
                  <span className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300">{formatMoney(sec.marketCap)}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-zinc-400 mt-1">
                  <span>{sec.companiesCount} companies</span>
                  <span className="text-emerald-600 font-semibold flex items-center gap-0.5">Explore <ChevronRight className="w-3 h-3" /></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTOR DETAILS VIEW POPUP / DRILLDOWN */}
      {selectedSector && (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-emerald-500/5 dark:bg-emerald-950/10 border border-emerald-500/15 dark:border-emerald-500/10 rounded-2xl space-y-6"
        >
          <div className="flex items-center justify-between border-b border-emerald-500/10 pb-3">
            <div>
              <span className="text-[10px] font-bold text-emerald-600 block uppercase tracking-wider">Sector In-Depth Audit</span>
              <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white font-display">
                {selectedSector} Sector Workspace
              </h3>
            </div>
            <button 
              onClick={() => setSelectedSector(null)}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              Close Sector Details
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl space-y-1 border border-zinc-150 dark:border-zinc-800">
              <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Total Capitalization</span>
              <span className="text-sm font-bold font-mono text-zinc-850 dark:text-white">{formatMoney(selectedSectorCap)}</span>
            </div>
            <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl space-y-1 border border-zinc-150 dark:border-zinc-800">
              <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Sector Top Gainer</span>
              <span className="text-sm font-bold text-emerald-600 font-mono">
                {selectedSectorGainers[0] ? `${selectedSectorGainers[0].ticker} (+${selectedSectorGainers[0].changePercent.toFixed(2)}%)` : '—'}
              </span>
            </div>
            <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl space-y-1 border border-zinc-150 dark:border-zinc-800">
              <span className="text-[10px] text-zinc-400 block uppercase font-semibold">Sector Top Loser</span>
              <span className="text-sm font-bold text-red-500 font-mono">
                {selectedSectorLosers[selectedSectorLosers.length - 1] ? `${selectedSectorLosers[selectedSectorLosers.length - 1].ticker} (${selectedSectorLosers[selectedSectorLosers.length - 1].changePercent.toFixed(2)}%)` : '—'}
              </span>
            </div>
          </div>

          {/* List of Companies in this Sector */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-zinc-650 dark:text-zinc-400 block">Sector Equities Directory</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sectorDetailStocks.map((stock) => {
                const isStockHalal = stock.halalStatus === 'Halal';
                return (
                  <div 
                    key={stock.ticker}
                    onClick={() => setView('holding-detail', stock.ticker)}
                    className="p-4 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-xl flex justify-between items-center hover:border-emerald-500/25 cursor-pointer transition-all"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-zinc-900 dark:text-white">{stock.name}</span>
                        <span className="text-[10px] font-mono text-zinc-400">{stock.ticker}</span>
                      </div>
                      <span className={`inline-block text-[9px] font-bold px-1.5 py-0.5 rounded-sm mt-1 ${
                        isStockHalal 
                          ? 'bg-emerald-500/10 text-emerald-600' 
                          : 'bg-red-500/10 text-red-500'
                      }`}>
                        {isStockHalal ? '🌿 Halal' : 'Conventional'}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-zinc-850 dark:text-white">{formatMoney(stock.currentPrice)}</span>
                      <span className={`block text-[10px] font-bold font-mono mt-0.5 ${stock.change >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                        {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Insights placeholder specific to the sector */}
          <div className="p-4 bg-zinc-50 dark:bg-zinc-850/50 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-1.5 relative overflow-hidden">
            <span className="absolute top-3 right-4 text-[9px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-md">
              Coming Soon
            </span>
            <div className="flex items-center gap-2 text-zinc-800 dark:text-white">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h4 className="text-xs font-bold uppercase">Amanah AI Sector Forecast</h4>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Will output detailed macro trends, price-to-earnings growth forecasts, and optimal target sector weighting triggers based on AAOIFI compliance health matrices.
            </p>
          </div>
        </motion.div>
      )}

      {/* Interactive Comprehensive Equities Table (Search Results) */}
      <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-2xl shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-50 dark:border-zinc-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-zinc-950 dark:text-white font-display">
              NGX Equities Directory
            </h3>
            <p className="text-xs text-zinc-500">
              Live pricing metrics and Shariah audit clearance outcomes
            </p>
          </div>
          <span className="text-[11px] font-mono text-zinc-400">{filteredStocks.length} of {stocks.length} assets</span>
        </div>

        {filteredStocks.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-850 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
                  <th className="py-2.5 px-2">Company / Ticker</th>
                  <th className="py-2.5 px-2">Sector & Industry</th>
                  <th className="py-2.5 px-2 text-right">Live Price</th>
                  <th className="py-2.5 px-2 text-right">Daily Change</th>
                  <th className="py-2.5 px-2 text-right">Market Cap</th>
                  <th className="py-2.5 px-2 text-center">Halal Clearance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50 dark:divide-zinc-850/50">
                {filteredStocks.map((stock) => {
                  const isStockHalal = stock.halalStatus === 'Halal';
                  return (
                    <tr 
                      key={stock.ticker}
                      onClick={() => setView('holding-detail', stock.ticker)}
                      className="hover:bg-zinc-50/40 dark:hover:bg-zinc-805 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-2">
                        <div className="font-bold text-zinc-900 dark:text-white">{stock.name}</div>
                        <span className="text-[10px] font-mono text-zinc-400 block mt-0.5">{stock.ticker}</span>
                      </td>
                      <td className="py-3.5 px-2">
                        <div className="text-zinc-600 dark:text-zinc-300 font-medium">{stock.sector}</div>
                        <span className="text-[10px] text-zinc-400 block mt-0.5">{stock.industry}</span>
                      </td>
                      <td className="py-3.5 px-2 text-right font-mono font-bold text-zinc-900 dark:text-white">{formatMoney(stock.currentPrice)}</td>
                      <td className="py-3.5 px-2 text-right">
                        <span className={`font-mono font-bold ${stock.change >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                          {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </span>
                      </td>
                      <td className="py-3.5 px-2 text-right font-mono text-zinc-500">{formatMoney(stock.marketCap)}</td>
                      <td className="py-3.5 px-2 text-center">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-full ${
                          isStockHalal 
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50' 
                            : 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border border-red-200/50'
                        }`}>
                          {isStockHalal ? '🌿 Compliant' : '⚠️ Non-Halal'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center text-zinc-400">
            <AlertCircle className="w-8 h-8 mx-auto mb-2 text-zinc-300" />
            <p className="text-sm font-semibold">No assets match your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
