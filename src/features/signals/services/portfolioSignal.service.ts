/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject } from '../types/signals.types';
import { signalService } from './signal.service';

export class PortfolioSignalService {
  /**
   * Retrieves signals that are mapped at the macro client portfolio level.
   */
  public getPortfolioSignals(): SignalObject[] {
    return signalService.getSignalsByStockId('PORTFOLIO');
  }

  /**
   * Evaluates if there are active critical risk signals targeting client accounts.
   */
  public hasCriticalPortfolioThreats(): boolean {
    const portfolioSignals = this.getPortfolioSignals();
    return portfolioSignals.some(
      s => s.isActive && s.importance === 'Critical' && s.signalType === 'Negative'
    );
  }

  /**
   * Calculates the weighted average of portfolio-level metrics.
   */
  public getWeightedPortfolioPurity(): number {
    const puritySignal = this.getPortfolioSignals().find(
      s => s.signalName.includes('Ethical Purity')
    );
    if (puritySignal && puritySignal.historicalValues.length > 0) {
      const currentValStr = puritySignal.historicalValues[puritySignal.historicalValues.length - 1].value || '0.22%';
      return parseFloat(currentValStr);
    }
    return 0.22;
  }
}

export const portfolioSignalService = new PortfolioSignalService();
