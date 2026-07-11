/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { 
  Holding, 
  PortfolioStats, 
  PortfolioTransaction, 
  WatchlistItem, 
  InvestmentGoal 
} from '../types/portfolio.types';
import { compilePortfolioStats } from '../utils/portfolio';
import { useMarketStore } from './market.store';
import { calculateAverageCost } from '../utils/portfolioCalculations';

interface PortfolioState {
  holdings: Holding[];
  transactions: PortfolioTransaction[];
  watchlistItems: WatchlistItem[];
  goals: InvestmentGoal[];
  
  // Legacy actions for compatibility with existing modals/views
  addHolding: (holding: Holding) => void;
  updateHolding: (ticker: string, units: number, averageCost: number) => void;
  deleteHolding: (ticker: string) => void;
  
  // New transaction database actions
  addTransaction: (tx: Omit<PortfolioTransaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  
  // Watchlist actions
  addWatchlist: (item: WatchlistItem) => void;
  removeWatchlist: (ticker: string) => void;
  updateWatchlistItem: (ticker: string, updates: Partial<WatchlistItem>) => void;
  
  // Goal actions
  addGoal: (goal: Omit<InvestmentGoal, 'id' | 'progressPercent'>) => void;
  updateGoalProgress: (id: string, currentAmount: number) => void;
  deleteGoal: (id: string) => void;
  
  getPortfolioStats: () => PortfolioStats;
}

const INITIAL_TRANSACTIONS: PortfolioTransaction[] = [
  {
    id: 'tx-1',
    date: '2026-01-10',
    stockTicker: 'DANGCEM',
    type: 'BUY',
    price: 1010.00,
    quantity: 202,
    fees: 1777.60,
    notes: 'Initial buy-in of Dangote Cement for long term infrastructure. Exceptional balance sheet.'
  },
  {
    id: 'tx-2',
    date: '2026-02-14',
    stockTicker: 'MTNN',
    type: 'BUY',
    price: 800.00,
    quantity: 29,
    fees: 203.00,
    notes: 'Purchased MTN on market pullback to capture growing broadband and data revenues.'
  },
  {
    id: 'tx-3',
    date: '2026-03-05',
    stockTicker: 'BUAFOODS',
    type: 'BUY',
    price: 910.00,
    quantity: 42,
    fees: 361.20,
    notes: 'Core food processing and sugar refining play. Highly defensive asset.'
  },
  {
    id: 'tx-4',
    date: '2026-01-20',
    stockTicker: 'JAIZBANK',
    type: 'BUY',
    price: 8.90,
    quantity: 2100,
    fees: 147.00,
    notes: 'Premier non-interest bank in Nigeria. Ultimate benchmark for Shariah compliance.'
  },
  {
    id: 'tx-5',
    date: '2026-04-18',
    stockTicker: 'NASCON',
    type: 'BUY',
    price: 195.00,
    quantity: 35,
    fees: 175.00,
    notes: 'Acquired seasoned household food seasoning exposure for excellent yields.'
  },
  {
    id: 'tx-6',
    date: '2026-05-02',
    stockTicker: 'OKOMUOIL',
    type: 'BUY',
    price: 1600.00,
    quantity: 12,
    fees: 226.80,
    notes: 'Palm oil and rubber estate crop. Strong hedge against macro inflation.'
  },
  {
    id: 'tx-7',
    date: '2026-05-15',
    stockTicker: 'JAIZBANK',
    type: 'DIVIDEND',
    price: 0.15,
    quantity: 2100,
    fees: 0.00,
    notes: 'Annual Halal cash dividend distribution from Jaiz Bank.'
  },
  {
    id: 'tx-8',
    date: '2026-06-01',
    stockTicker: 'BUAFOODS',
    type: 'BONUS_ISSUE',
    price: 0.00,
    quantity: 4,
    fees: 0.00,
    notes: 'Bonus share release of 1-for-10 holdings. Increased units from 42 to 46.'
  }
];

const INITIAL_WATCHLIST: WatchlistItem[] = [
  {
    stockTicker: 'UNILEVER',
    notes: 'Restructured personal and household products line showing solid cash flow improvements.',
    priority: 'High',
    targetBuyPrice: 18.00,
    targetAllocation: 10,
    reasonForWatching: 'Awaiting attractive entry price. Solid Shariah-compliant personal care play.'
  },
  {
    stockTicker: 'DANGCEM',
    notes: 'Looking to add on macro weakness if price slips below ₦1000 again.',
    priority: 'Medium',
    targetBuyPrice: 980.00,
    targetAllocation: 25,
    reasonForWatching: 'Amanah AI indicates highly robust long-term infra demand in Nigeria.'
  }
];

const INITIAL_GOALS: InvestmentGoal[] = [
  {
    id: 'goal-1',
    title: 'Milestone: ₦5,000,000 Portfolio',
    targetAmount: 5000000,
    currentAmount: 2330000, // Derived total value
    targetDate: '2026-12-31',
    category: 'portfolio_value',
    progressPercent: 46.6
  },
  {
    id: 'goal-2',
    title: 'Monthly Passive Halal Income',
    targetAmount: 50000,
    currentAmount: 14500,
    targetDate: '2026-12-31',
    category: 'monthly_dividend',
    progressPercent: 29.0
  },
  {
    id: 'goal-3',
    title: 'Emergency Halal Reserve',
    targetAmount: 1000000,
    currentAmount: 850000,
    targetDate: '2026-09-30',
    category: 'emergency_fund',
    progressPercent: 85.0
  },
  {
    id: 'goal-4',
    title: 'Retirement Wealth Builder',
    targetAmount: 20000000,
    currentAmount: 2330000,
    targetDate: '2035-01-01',
    category: 'retirement',
    progressPercent: 11.6
  }
];

// Helper to rebuild holdings array based on transactions
function rebuildHoldings(transactions: PortfolioTransaction[]): Holding[] {
  const tickers = Array.from(new Set(transactions.map((t) => t.stockTicker)));
  const holdings: Holding[] = [];

  tickers.forEach((ticker) => {
    const stockTxs = transactions.filter((t) => t.stockTicker === ticker);
    let units = 0;

    stockTxs.forEach((t) => {
      if (t.type === 'BUY' || t.type === 'RIGHTS_ISSUE') {
        units += t.quantity;
      } else if (t.type === 'SELL') {
        units = Math.max(0, units - t.quantity);
      } else if (t.type === 'BONUS_ISSUE' || t.type === 'STOCK_SPLIT') {
        units += t.quantity;
      }
    });

    if (units > 0) {
      const averageCost = calculateAverageCost(transactions, ticker);
      const firstTx = [...stockTxs].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
      holdings.push({
        stockTicker: ticker,
        units,
        averageCost,
        purchaseDate: firstTx ? firstTx.date : new Date().toISOString().split('T')[0],
      });
    }
  });

  return holdings;
}

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  transactions: INITIAL_TRANSACTIONS,
  holdings: rebuildHoldings(INITIAL_TRANSACTIONS),
  watchlistItems: INITIAL_WATCHLIST,
  goals: INITIAL_GOALS,

  // Synchronize transaction database when adding positions manually
  addHolding: (newHolding) => {
    set((state) => {
      const newTx: PortfolioTransaction = {
        id: `tx-${Date.now()}`,
        date: newHolding.purchaseDate || new Date().toISOString().split('T')[0],
        stockTicker: newHolding.stockTicker,
        type: 'BUY',
        price: newHolding.averageCost,
        quantity: newHolding.units,
        fees: Number((newHolding.averageCost * newHolding.units * 0.005).toFixed(2)),
        notes: 'Logged via position directory quick setup.'
      };

      const updatedTxs = [...state.transactions, newTx];
      return {
        transactions: updatedTxs,
        holdings: rebuildHoldings(updatedTxs)
      };
    });
  },

  updateHolding: (ticker, units, averageCost) => {
    set((state) => {
      // Clear previous transactions of this ticker and create a single clean purchase
      const filteredTxs = state.transactions.filter(t => t.stockTicker !== ticker);
      const newTx: PortfolioTransaction = {
        id: `tx-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        stockTicker: ticker,
        type: 'BUY',
        price: averageCost,
        quantity: units,
        fees: Number((averageCost * units * 0.005).toFixed(2)),
        notes: 'Consolidated holding adjustments.'
      };

      const updatedTxs = [...filteredTxs, newTx];
      return {
        transactions: updatedTxs,
        holdings: rebuildHoldings(updatedTxs)
      };
    });
  },

  deleteHolding: (ticker) => {
    set((state) => {
      const updatedTxs = state.transactions.filter(t => t.stockTicker !== ticker);
      return {
        transactions: updatedTxs,
        holdings: rebuildHoldings(updatedTxs)
      };
    });
  },

  // Direct transactions management
  addTransaction: (tx) => {
    set((state) => {
      const newTx: PortfolioTransaction = {
        ...tx,
        id: `tx-${Date.now()}`
      };
      const updatedTxs = [...state.transactions, newTx];
      return {
        transactions: updatedTxs,
        holdings: rebuildHoldings(updatedTxs)
      };
    });
  },

  deleteTransaction: (id) => {
    set((state) => {
      const updatedTxs = state.transactions.filter(t => t.id !== id);
      return {
        transactions: updatedTxs,
        holdings: rebuildHoldings(updatedTxs)
      };
    });
  },

  // Watchlist
  addWatchlist: (item) => {
    set((state) => {
      if (state.watchlistItems.some((w) => w.stockTicker === item.stockTicker)) {
        return state;
      }
      return { watchlistItems: [...state.watchlistItems, item] };
    });
  },

  removeWatchlist: (ticker) => {
    set((state) => ({
      watchlistItems: state.watchlistItems.filter((w) => w.stockTicker !== ticker)
    }));
  },

  updateWatchlistItem: (ticker, updates) => {
    set((state) => ({
      watchlistItems: state.watchlistItems.map((w) => 
        w.stockTicker === ticker ? { ...w, ...updates } : w
      )
    }));
  },

  // Investment Goals
  addGoal: (goal) => {
    set((state) => {
      const id = `goal-${Date.now()}`;
      const progressPercent = Number(((goal.currentAmount / goal.targetAmount) * 100).toFixed(1));
      return {
        goals: [...state.goals, { ...goal, id, progressPercent }]
      };
    });
  },

  updateGoalProgress: (id, currentAmount) => {
    set((state) => ({
      goals: state.goals.map((g) => {
        if (g.id === id) {
          const progressPercent = Number(((currentAmount / g.targetAmount) * 100).toFixed(1));
          return { ...g, currentAmount, progressPercent };
        }
        return g;
      })
    }));
  },

  deleteGoal: (id) => {
    set((state) => ({
      goals: state.goals.filter((g) => g.id !== id)
    }));
  },

  getPortfolioStats: () => {
    const stocks = useMarketStore.getState().stocks;
    const holdings = get().holdings;
    return compilePortfolioStats(holdings, stocks);
  }
}));
