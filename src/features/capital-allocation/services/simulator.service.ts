/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Holding } from '../../../types/portfolio.types';
import { Stock } from '../../../types/stock.types';
import { SimulatorProjection, WhatIfScenarioInput } from '../types/capital-allocation.types';
import { simulatePortfolio } from '../utils/capital-allocation.utils';

export class SimulatorService {
  /**
   * Run custom action triggers on portfolio
   */
  public runSimulation(
    holdings: Holding[],
    cash: number,
    stocks: Stock[],
    actions: {
      type: 'ADD_CAPITAL' | 'SELL_POSITION' | 'BUY_POSITION' | 'REDUCE_POSITION' | 'DIVIDEND_INFLOW';
      ticker?: string;
      amount: number;
    }[]
  ): SimulatorProjection {
    return simulatePortfolio(holdings, cash, stocks, actions);
  }

  /**
   * Processes a predefined macro what-if scenario.
   */
  public processWhatIfScenario(
    holdings: Holding[],
    cash: number,
    stocks: Stock[],
    scenario: WhatIfScenarioInput
  ): SimulatorProjection {
    const actions: {
      type: 'ADD_CAPITAL' | 'SELL_POSITION' | 'BUY_POSITION' | 'REDUCE_POSITION' | 'DIVIDEND_INFLOW';
      ticker?: string;
      amount: number;
    }[] = [];

    // 1. Incorporate additional cash
    if (scenario.additionalCash > 0) {
      actions.push({ type: 'ADD_CAPITAL', amount: scenario.additionalCash });
    }

    // 2. Incorporate dividend inflows
    if (scenario.dividendReceivedAmount > 0) {
      actions.push({ type: 'DIVIDEND_INFLOW', amount: scenario.dividendReceivedAmount });
    }

    // 3. Incorporate position sales
    if (scenario.positionSoldTicker && scenario.positionSoldAmount > 0) {
      actions.push({
        type: 'SELL_POSITION',
        ticker: scenario.positionSoldTicker,
        amount: scenario.positionSoldAmount
      });
    }

    // Adjust stock prices temporarily for market movements
    const adjustedStocks = stocks.map(s => {
      let price = s.currentPrice;
      if (scenario.marketDeclinePercent > 0) {
        price = price * (1 - scenario.marketDeclinePercent / 100);
      } else if (scenario.marketRecoveryPercent > 0) {
        price = price * (1 + scenario.marketRecoveryPercent / 100);
      }
      return {
        ...s,
        currentPrice: price
      };
    });

    const projection = simulatePortfolio(holdings, cash, adjustedStocks, actions);

    // Customize summary details based on what-if triggers
    let scenarioText = 'Static simulation.';
    if (scenario.marketDeclinePercent > 0) {
      scenarioText = `Defensive Stress Test (Market -${scenario.marketDeclinePercent}%): Projected portfolio values adjusted for macro compression. Pure Halal cash cushions buffer the overall health score from steep declines.`;
    } else if (scenario.marketRecoveryPercent > 0) {
      scenarioText = `Expansion Forecast (Market +${scenario.marketRecoveryPercent}%): Captures upside growth in infrastructure (DANGCEM) and communication (MTNN) pillars. High coverage ratios projected.`;
    } else if (scenario.additionalCash > 0) {
      scenarioText = `Capital Injection (₦${scenario.additionalCash.toLocaleString()}): Enhances purchasing power. Recommends routing into high-ranking opportunities to lock in compound dividend yields.`;
    }

    return {
      ...projection,
      committeeSummary: scenarioText
    };
  }
}

export const simulatorService = new SimulatorService();
