/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject, SignalHistoryItem, SignalStatus, SignalStrength } from '../types/signals.types';
import { signalService } from './signal.service';

export interface SignalHistoryEvent {
  id: string;
  signalId: string;
  stockId: string;
  signalName: string;
  eventType: 'CREATED' | 'STATUS_CHANGE' | 'STRENGTH_CHANGE' | 'EXPIRED';
  fromValue: string;
  toValue: string;
  timestamp: number;
  reason: string;
}

export class SignalHistoryService {
  /**
   * Generates a unified historical log of all signal shifts across the system.
   */
  public getUnifiedHistoryLog(): SignalHistoryEvent[] {
    const signals = signalService.getSignals();
    const events: SignalHistoryEvent[] = [];

    signals.forEach(signal => {
      // Each signal has static history items in historicalValues. Let's map them to events.
      signal.historicalValues.forEach((history, idx) => {
        const prevHistory = idx > 0 ? signal.historicalValues[idx - 1] : null;
        
        if (!prevHistory) {
          // This represents initial creation
          events.push({
            id: `${signal.id}-hist-init`,
            signalId: signal.id,
            stockId: signal.stockId,
            signalName: signal.signalName,
            eventType: 'CREATED',
            fromValue: 'None',
            toValue: history.status,
            timestamp: history.timestamp,
            reason: history.reason || 'Signal initialized on evidence ingestion.'
          });
        } else {
          // Check for status changes
          if (prevHistory.status !== history.status) {
            events.push({
              id: `${signal.id}-hist-status-${idx}`,
              signalId: signal.id,
              stockId: signal.stockId,
              signalName: signal.signalName,
              eventType: 'STATUS_CHANGE',
              fromValue: prevHistory.status,
              toValue: history.status,
              timestamp: history.timestamp,
              reason: history.reason || 'Status updated based on audited financials.'
            });
          }

          // Check for strength changes
          if (prevHistory.strength !== history.strength) {
            events.push({
              id: `${signal.id}-hist-strength-${idx}`,
              signalId: signal.id,
              stockId: signal.stockId,
              signalName: signal.signalName,
              eventType: 'STRENGTH_CHANGE',
              fromValue: prevHistory.strength,
              toValue: history.strength,
              timestamp: history.timestamp,
              reason: history.reason || 'Signal strength recalibrated from model audit.'
            });
          }
        }
      });

      // If inactive or expired, append an expiry event
      if (!signal.isActive || signal.status === 'Expired') {
        events.push({
          id: `${signal.id}-hist-expired`,
          signalId: signal.id,
          stockId: signal.stockId,
          signalName: signal.signalName,
          eventType: 'EXPIRED',
          fromValue: signal.status,
          toValue: 'Expired',
          timestamp: signal.expiryDate,
          reason: 'Signal exceeded temporal validity boundary.'
        });
      }
    });

    // Sort descending by timestamp
    return events.sort((a, b) => b.timestamp - a.timestamp);
  }

  /**
   * Appends a new historical event to a signal.
   */
  public addHistoryItem(
    signalId: string,
    status: SignalStatus,
    strength: SignalStrength,
    value?: string,
    reason?: string
  ): void {
    const signal = signalService.getSignalById(signalId);
    if (signal) {
      const newItem: SignalHistoryItem = {
        timestamp: Date.now(),
        status,
        strength,
        value,
        reason
      };
      signal.historicalValues.push(newItem);
      signal.status = status;
      signal.strength = strength;
      signal.lastUpdated = Date.now();
    }
  }
}

export const signalHistoryService = new SignalHistoryService();
