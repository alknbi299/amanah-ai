/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';

interface WatchlistState {
  watchlist: string[];
  addToWatchlist: (ticker: string) => void;
  removeFromWatchlist: (ticker: string) => void;
  isInWatchlist: (ticker: string) => boolean;
}

export const useWatchlistStore = create<WatchlistState>((set, get) => ({
  watchlist: ['DANGCEM', 'JAIZBANK'],
  addToWatchlist: (ticker) => {
    set((state) => {
      if (state.watchlist.includes(ticker)) return state;
      return { watchlist: [...state.watchlist, ticker] };
    });
  },
  removeFromWatchlist: (ticker) => {
    set((state) => ({
      watchlist: state.watchlist.filter((t) => t !== ticker)
    }));
  },
  isInWatchlist: (ticker) => {
    return get().watchlist.includes(ticker);
  },
}));
