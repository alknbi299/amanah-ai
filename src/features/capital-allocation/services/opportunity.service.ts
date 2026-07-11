/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OpportunityRankingItem } from '../types/capital-allocation.types';
import { MOCK_OPPORTUNITIES } from '../mock/capital-allocation.mock';
import { calculateOpportunityScore } from '../utils/capital-allocation.utils';

export class OpportunityService {
  /**
   * Returns all ranked stock opportunities based on our algorithmic model.
   */
  public getRankedOpportunities(): OpportunityRankingItem[] {
    // Dynamic score mapping for simulated variability
    return MOCK_OPPORTUNITIES.map(opp => {
      // Base calculation on pre-defined components
      let commScore = 80;
      let recScore = 80;
      let fundScore = 85;

      if (opp.stockId === 'DANGCEM') {
        commScore = 90; recScore = 95; fundScore = 92;
      } else if (opp.stockId === 'MTNN') {
        commScore = 80; recScore = 75; fundScore = 88;
      } else if (opp.stockId === 'BUAFOODS') {
        commScore = 70; recScore = 90; fundScore = 78;
      } else if (opp.stockId === 'JAIZBANK') {
        commScore = 85; recScore = 95; fundScore = 70;
      } else if (opp.stockId === 'OKOMUOIL') {
        commScore = 60; recScore = 65; fundScore = 80;
      }

      const derivedScore = calculateOpportunityScore(commScore, recScore, fundScore);

      return {
        ...opp,
        opportunityScore: derivedScore
      };
    }).sort((a, b) => b.opportunityScore - a.opportunityScore)
      .map((opp, idx) => ({
        ...opp,
        opportunityRank: idx + 1
      }));
  }

  /**
   * Retrieves detail for a single ticker opportunity.
   */
  public getOpportunityByTicker(ticker: string): OpportunityRankingItem | undefined {
    const opps = this.getRankedOpportunities();
    return opps.find(o => o.stockId === ticker);
  }
}

export const opportunityService = new OpportunityService();
