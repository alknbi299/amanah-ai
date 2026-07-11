/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CorporateAction } from '../types/stock.types';

export interface ICorporateActionsService {
  getCorporateActions(ticker?: string): Promise<CorporateAction[]>;
}

export class CorporateActionsService implements ICorporateActionsService {
  private actions: CorporateAction[] = [
    {
      id: 'ca-1',
      date: '2026-08-20',
      type: 'Secondary Listing',
      title: 'DANGCEM Dual Listing Intention',
      description: 'Dangote Cement PLC announces strategic interest in a secondary listing on the London Stock Exchange (LSE) to deepen liquidity and global equity access.',
    },
    {
      id: 'ca-2',
      date: '2026-06-15',
      type: 'Dividend',
      title: 'MTNN Final Dividend Approval',
      description: 'MTN Nigeria shareholders approve a final dividend payout of N10.00 per ordinary share at the 2026 Annual General Meeting.',
    },
    {
      id: 'ca-3',
      date: '2026-05-30',
      type: 'AGM',
      title: 'BUAFOODS Annual General Meeting',
      description: 'BUA Foods PLC to host its AGM at Abuja Congress Hall to present the audited accounts and approve capital re-investment plans.',
    },
    {
      id: 'ca-4',
      date: '2026-07-10',
      type: 'CEO Changes',
      title: 'JAIZBANK CEO Appointment',
      description: 'Jaiz Bank PLC announces the appointment of a new Managing Director, subject to Central Bank of Nigeria confirmation, to spearhead digital expansion.',
    },
    {
      id: 'ca-5',
      date: '2026-04-18',
      type: 'Bonus Issue',
      title: 'NASCON 1-for-10 Bonus Issue',
      description: 'NASCON board proposes a bonus share distribution of 1 share for every 10 shares held, capitalising N245 Million from retained reserves.',
    },
    {
      id: 'ca-6',
      date: '2026-03-05',
      type: 'Share Buyback',
      title: 'DANGCEM Share Buy-Back Programme',
      description: 'Dangote Cement board approves Phase 3 of its share buy-back program to repurchase up to 1% of issued share capital on the NGX floor.',
    },
    {
      id: 'ca-7',
      date: '2026-09-01',
      type: 'Stock Split',
      title: 'OKOMUOIL Stock Split Proposition',
      description: 'Okomu Oil Palm board debates a potential 2-for-1 stock split to enhance stock trading liquidity on regional exchanges.',
    }
  ];

  async getCorporateActions(ticker?: string): Promise<CorporateAction[]> {
    if (ticker) {
      // Find matching corporate actions
      return this.actions.filter((a) => a.title.toUpperCase().includes(ticker.toUpperCase()) || a.description.toUpperCase().includes(ticker.toUpperCase()));
    }
    return this.actions;
  }
}

export const corporateActionsService = new CorporateActionsService();
