/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject, SignalCategory } from '../types/signals.types';
import { signalService } from './signal.service';

export class MarketSignalService {
  /**
   * Retrieves signals categorized as Macro, Market, or Sector level indicators.
   */
  public getMarketMacroSignals(): SignalObject[] {
    const marketCategories: SignalCategory[] = ['Macro', 'Market', 'Sector'];
    return signalService.getSignals().filter(s => 
      marketCategories.includes(s.signalCategory) || s.tags.includes('Macro')
    );
  }

  /**
   * Returns a list of all active positive market catalysts.
   */
  public getMarketCatalysts(): SignalObject[] {
    return this.getMarketMacroSignals().filter(s => s.isActive && s.signalType === 'Positive');
  }

  /**
   * Returns a summary ratio of positive vs negative market indicators.
   */
  public getMarketSentimentRatio(): { ratio: number; sentiment: 'Bullish' | 'Neutral' | 'Bearish' } {
    const macroSignals = this.getMarketMacroSignals();
    const positive = macroSignals.filter(s => s.signalType === 'Positive').length;
    const negative = macroSignals.filter(s => s.signalType === 'Negative').length;
    
    if (positive + negative === 0) {
      return { ratio: 0.5, sentiment: 'Neutral' };
    }

    const ratio = positive / (positive + negative);
    
    let sentiment: 'Bullish' | 'Neutral' | 'Bearish' = 'Neutral';
    if (ratio > 0.6) sentiment = 'Bullish';
    else if (ratio < 0.4) sentiment = 'Bearish';

    return { ratio, sentiment };
  }
}

export const marketSignalService = new MarketSignalService();
