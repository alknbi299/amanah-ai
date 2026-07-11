/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { calculateCashReserve } from '../utils/capital-allocation.utils';

export interface CashOptimizationBreakdown {
  currentCash: number;
  suggestedInvestment: number;
  suggestedReserve: number;
  emergencyReserve: number;
  remainingCash: number;
  allocationDescription: string;
}

export class CashOptimizerService {
  /**
   * Optimizes cash holding relative to chosen risk model and total available capital.
   */
  public optimizeCash(
    totalCapital: number,
    riskProfile: 'Low' | 'Medium' | 'High'
  ): CashOptimizationBreakdown {
    const reserves = calculateCashReserve(totalCapital, riskProfile);
    
    // Additional emergency cushion: 10% for high risk, 5% for medium risk, 3% for low risk
    let emergencyFactor = 0.05;
    if (riskProfile === 'Low') {
      emergencyFactor = 0.03;
    } else if (riskProfile === 'High') {
      emergencyFactor = 0.10;
    }
    
    const emergencyReserve = Math.round(totalCapital * emergencyFactor);
    const suggestedReserve = reserves.recommendedCashReserve;
    const suggestedInvestment = Math.max(0, totalCapital - suggestedReserve);
    const remainingCash = Math.max(0, suggestedReserve - emergencyReserve);
    
    let allocationDescription = 'Balanced cash allocation suitable for steady market deployment.';
    if (riskProfile === 'Low') {
      allocationDescription = 'Aggressive deployment mode. High allocation to equities; minimum cash drag.';
    } else if (riskProfile === 'High') {
      allocationDescription = 'Defensive cash hoarding. Deep reserves to buffer against extreme macro volatility.';
    }

    return {
      currentCash: totalCapital,
      suggestedInvestment,
      suggestedReserve,
      emergencyReserve,
      remainingCash,
      allocationDescription
    };
  }
}

export const cashOptimizerService = new CashOptimizerService();
