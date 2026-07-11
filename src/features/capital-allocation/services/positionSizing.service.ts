/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PositionSizingType, RecommendedPosition } from '../types/capital-allocation.types';

export class PositionSizingService {
  /**
   * Generates position sizing recommendation based on stock score, market price, and target capital.
   */
  public generateRecommendation(
    ticker: string,
    score: number,
    price: number,
    allottedCapital: number
  ): RecommendedPosition {
    let action: PositionSizingType = 'Maintain Position';
    let reason = 'Hold baseline weight relative to sector profile.';

    if (score >= 85) {
      action = 'Initiate Position';
      if (ticker === 'DANGCEM') {
        action = 'Initiate Position';
        reason = 'High-conviction infrastructure play with Shariah compliant debt levels.';
      } else {
        action = 'Increase Position';
        reason = 'Excellent compound yield trends and top committee rating.';
      }
    } else if (score >= 75) {
      action = 'Increase Position';
      reason = 'Defensive buffer profile matches stable macro deployment targets.';
    } else if (score >= 65) {
      action = 'Maintain Position';
      reason = 'Steady dividend yields supporting core target flows.';
    } else if (score >= 45) {
      action = 'Reduce Position';
      reason = 'Minor regulatory or balance sheet friction; exercise moderate capital preservation.';
    } else {
      action = 'Avoid New Allocation';
      reason = 'Unfavorable risk-reward balance or critical purification limits reached.';
    }

    const targetUnits = price > 0 ? Math.floor(allottedCapital / price) : 0;

    return {
      stockId: ticker,
      action,
      allocationPercentage: 0, // This will be calculated globally by capital allocation coordinator
      amountToDeploy: allottedCapital,
      priceAtRecommendation: price,
      targetUnits,
      reason
    };
  }

  /**
   * Static lookup of standard sizing constraints
   */
  public getSizingLimits(): Record<PositionSizingType, { minPct: number; maxPct: number; description: string }> {
    return {
      'Initiate Position': {
        minPct: 5,
        maxPct: 15,
        description: 'Establish initial foothold with strict safety margin constraints.'
      },
      'Increase Position': {
        minPct: 10,
        maxPct: 35,
        description: 'Channel secondary tranches into high-conviction assets with positive momentum.'
      },
      'Maintain Position': {
        minPct: 5,
        maxPct: 30,
        description: 'Keep current shares active; capture dividend income without expanding capital risk.'
      },
      'Reduce Position': {
        minPct: 0,
        maxPct: 10,
        description: 'Harvest capital gradually due to creeping sector risks or debt expansion.'
      },
      'Avoid New Allocation': {
        minPct: 0,
        maxPct: 0,
        description: 'Zero allocation; await full audit clearance or pricing pullback.'
      }
    };
  }
}

export const positionSizingService = new PositionSizingService();
