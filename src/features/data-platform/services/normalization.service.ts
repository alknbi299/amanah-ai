/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  NormalizedPrice, 
  NormalizedFundamentals, 
  NormalizedFinancialStatement 
} from '../types';
import { normalizePrice, normalizeDate } from '../utils';

export class NormalizationService {
  /**
   * Translates raw NGX Exchange Feed Price records
   */
  normalizeNGXPrice(raw: { SYMBOL: string; CLOSE_PRC: string; CHG_VAL: string; CHG_PCT: string; TOT_VOL: string; LST_UPD_TM: string; CRNCY?: string }): NormalizedPrice {
    const price = normalizePrice(raw.CLOSE_PRC);
    const change = normalizePrice(raw.CHG_VAL);
    const volume = parseInt(raw.TOT_VOL.replace(/,/g, ''), 10) || 0;
    const cleanPct = parseFloat(raw.CHG_PCT.replace(/[%\s+]/g, '')) || 0;
    
    return {
      ticker: raw.SYMBOL,
      price,
      change,
      changePercent: cleanPct,
      volume,
      timestamp: normalizeDate(raw.LST_UPD_TM),
      currency: raw.CRNCY || 'NGN'
    };
  }

  /**
   * Translates raw FMP Price records
   */
  normalizeFMPPrice(raw: { symbol: string; price: number; change: number; changesPercentage: number; volume: number }): NormalizedPrice {
    // FMP has ticker symbols sometimes appended with suffixes like ".LG"
    const ticker = raw.symbol.split('.')[0];
    return {
      ticker,
      price: raw.price,
      change: raw.change,
      changePercent: raw.changesPercentage,
      volume: raw.volume,
      timestamp: new Date().toISOString(),
      currency: 'NGN'
    };
  }

  /**
   * Translates raw Yahoo Quote structures
   */
  normalizeYahooPrice(raw: { ticker: string; quote: { regularMarketPrice: number; regularMarketChange: number; regularMarketChangePercent: number; regularMarketVolume: number }; meta?: { currency?: string } }): NormalizedPrice {
    const ticker = raw.ticker.split('.')[0];
    return {
      ticker,
      price: raw.quote.regularMarketPrice,
      change: raw.quote.regularMarketChange,
      changePercent: raw.quote.regularMarketChangePercent,
      volume: raw.quote.regularMarketVolume,
      timestamp: new Date().toISOString(),
      currency: raw.meta?.currency || 'NGN'
    };
  }

  /**
   * Translates raw fundamental ratios into standard corporate stats
   */
  normalizeFundamentals(
    ticker: string, 
    raw: { marketCap?: number; pe?: number; peRatio?: number; pb?: number; pbRatio?: number; debtToEquity?: number; roe?: number; sector?: string; industry?: string; shariahCompliant?: boolean }
  ): NormalizedFundamentals {
    const marketCap = raw.marketCap || 0;
    const peRatio = raw.peRatio || raw.pe || 0;
    const pbRatio = raw.pbRatio || raw.pb || 0;
    const debtToEquity = raw.debtToEquity || 0;
    const roe = raw.roe || 0;
    const sector = raw.sector || 'Unclassified';
    const industry = raw.industry || 'Unclassified';
    const shariahCompliant = raw.shariahCompliant !== false;

    return {
      ticker,
      marketCap,
      peRatio,
      pbRatio,
      debtToEquity,
      roe,
      sector,
      industry,
      shariahCompliant
    };
  }
}

export const normalizationService = new NormalizationService();
