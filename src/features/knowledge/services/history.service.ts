/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ThesisHistoryVersion, ConvictionHistoryPoint } from '../types/knowledge.types';
import { mockThesisHistory, mockConvictionHistory } from '../mock/knowledge.mock';

export interface DecisionHistoryLog {
  id: string;
  stockId: string;
  timestamp: number;
  previousRecommendation: string;
  currentRecommendation: string;
  reasonForChange: string;
  evidence: string[];
  confidence: string;
  relatedSignals: string[];
  relatedRecovery?: string[];
  relatedNews?: string[];
}

class HistoryService {
  private thesisVersions: ThesisHistoryVersion[] = [...mockThesisHistory];
  private convictionHistory: ConvictionHistoryPoint[] = [...mockConvictionHistory];
  private decisionLogs: DecisionHistoryLog[] = [
    {
      id: 'DH-001',
      stockId: 'DANGCEM',
      timestamp: Date.now() - 12 * 24 * 60 * 60 * 1000,
      previousRecommendation: 'HOLD',
      currentRecommendation: 'STRONG BUY',
      reasonForChange: 'Full transition to alternative biofuels coupled with NGN 42B interest-bearing debt de-leveraging.',
      evidence: [
        'Total interest-bearing debt to asset ratio dropped to 14.5% (Shariah limit is 33%).',
        'Fuel switch complete, isolating margins from diesel import volatility.'
      ],
      confidence: 'High',
      relatedSignals: ['SIG-DANGCEM-01'],
      relatedRecovery: ['REC-DANGCEM-102']
    },
    {
      id: 'DH-002',
      stockId: 'MTNN',
      timestamp: Date.now() - 8 * 24 * 60 * 60 * 1000,
      previousRecommendation: 'HOLD',
      currentRecommendation: 'ACCUMULATE',
      reasonForChange: 'Completion of long-term USD indexed tower lease hedge with IHS Towers.',
      evidence: [
        'USD linked lease indexation reduced, hedging operational expenditure against local naira devaluations.',
        'Steady 10-year NCC spectrum license renewal finalized.'
      ],
      confidence: 'High',
      relatedSignals: ['SIG-MTNN-02']
    },
    {
      id: 'DH-003',
      stockId: 'NESTLE',
      timestamp: Date.now() - 17 * 24 * 60 * 60 * 1000,
      previousRecommendation: 'ACCUMULATE',
      currentRecommendation: 'REDUCE',
      reasonForChange: 'Severe commodity cocoa-bean inflation squeezing manufacturing margins beyond ethical capital safety buffer.',
      evidence: [
        'Cocoa and sugar commodities surged +18% on global commodity index.',
        'Expected earnings margin shrinkage of -6.5% threatens immediate dividend payouts.'
      ],
      confidence: 'Very High',
      relatedSignals: ['SIG-NESTLE-05']
    }
  ];

  /**
   * Retrieves chronological thesis evolution versions for a stock.
   */
  public getThesisHistory(stockId: string): ThesisHistoryVersion[] {
    const stockIdUpper = stockId.toUpperCase();
    return this.thesisVersions
      .filter(t => t.stockId.toUpperCase() === stockIdUpper)
      .sort((a, b) => b.timestamp - a.timestamp); // most recent version first
  }

  /**
   * Retrieves decision shift logs for a specific stock or all stocks.
   */
  public getDecisionHistory(stockId?: string): DecisionHistoryLog[] {
    if (!stockId || stockId === 'ALL') {
      return [...this.decisionLogs].sort((a, b) => b.timestamp - a.timestamp);
    }
    const stockIdUpper = stockId.toUpperCase();
    return this.decisionLogs
      .filter(d => d.stockId.toUpperCase() === stockIdUpper)
      .sort((a, b) => b.timestamp - a.timestamp);
  }

  /**
   * Retrieves historic conviction scores.
   */
  public getConvictionHistory(stockId: string): ConvictionHistoryPoint[] {
    const stockIdUpper = stockId.toUpperCase();
    return this.convictionHistory
      .filter(c => c.stockId.toUpperCase() === stockIdUpper)
      .sort((a, b) => a.timestamp - b.timestamp); // ascending for charts
  }

  /**
   * Creates a new historical record of thesis evolution.
   */
  public archiveThesisVersion(version: ThesisHistoryVersion): void {
    this.thesisVersions.push(version);
  }

  /**
   * Creates a new decision rating change log.
   */
  public logDecisionShift(log: DecisionHistoryLog): void {
    this.decisionLogs.push(log);
  }
}

export const historyService = new HistoryService();
