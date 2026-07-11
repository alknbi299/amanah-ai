/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KnowledgeEvent, ConvictionHistoryPoint } from '../types/knowledge.types';
import { knowledgeService } from './knowledge.service';
import { mockConvictionHistory } from '../mock/knowledge.mock';
import { calculateConvictionTrend, ConvictionTrend } from '../utils/knowledge.utils';

class MemoryService {
  private convictionPoints: ConvictionHistoryPoint[] = [...mockConvictionHistory];

  /**
   * Retrieves long-term memory events for a specific stock ticker.
   */
  public getStockMemoryTimeline(stockId: string): KnowledgeEvent[] {
    const allEvents = knowledgeService.getEvents();
    const stockIdUpper = stockId.toUpperCase();
    
    return allEvents.filter(e => 
      e.entityId.toUpperCase() === stockIdUpper || 
      (e.tags && e.tags.some(t => t.toUpperCase() === stockIdUpper))
    );
  }

  /**
   * Retrieves portfolio-wide strategic memory events.
   */
  public getPortfolioMemoryTimeline(): KnowledgeEvent[] {
    const allEvents = knowledgeService.getEvents();
    return allEvents.filter(e => 
      e.entityType === 'Portfolio' || 
      e.entityId === 'PORTFOLIO' || 
      e.tags.some(t => t.toLowerCase() === 'portfolio' || t.toLowerCase() === 'rebalancing')
    );
  }

  /**
   * Retrieves chronological conviction points logged for a stock.
   */
  public getStockConvictionHistory(stockId: string): ConvictionHistoryPoint[] {
    const stockIdUpper = stockId.toUpperCase();
    return this.convictionPoints
      .filter(p => p.stockId.toUpperCase() === stockIdUpper)
      .sort((a, b) => a.timestamp - b.timestamp);
  }

  /**
   * Calculates current conviction trend analytics for a stock.
   */
  public getStockConvictionTrend(stockId: string): ConvictionTrend {
    return calculateConvictionTrend(this.convictionPoints, stockId);
  }

  /**
   * Logs a new conviction data snapshot to memory.
   */
  public recordConvictionPoint(point: ConvictionHistoryPoint): void {
    this.convictionPoints.push(point);
  }

  /**
   * Gets list of stocks that have memory files loaded.
   */
  public getTrackedStocksWithMemory(): string[] {
    const stocks = new Set<string>();
    const allEvents = knowledgeService.getEvents();
    allEvents.forEach(e => {
      if (e.entityType === 'Stock' || e.entityType === 'Decision' || e.entityType === 'Recovery') {
        if (e.entityId !== 'PORTFOLIO') {
          stocks.add(e.entityId.toUpperCase());
        }
      }
    });
    return Array.from(stocks);
  }
}

export const memoryService = new MemoryService();
