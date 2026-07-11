/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Session, SyncPayload, BackupMetadata } from '../types';
import { sessionService } from '../services/session.service';
import { syncService } from '../services/sync.service';
import { securityService } from '../services/security.service';

/**
 * Validates whether a given session is active and unexpired.
 */
export function validateSession(session: Session | null): boolean {
  return sessionService.validateSession(session);
}

/**
 * Pushes state to cloud and synchronizes local preferences.
 */
export async function syncPortfolio(userId: string, data: SyncPayload): Promise<string> {
  return await syncService.pushStateToCloud(userId, data);
}

/**
 * Restores local stores to matched version backups.
 */
export function restoreBackup(backup: BackupMetadata): SyncPayload {
  // Return the backup's payload to the store to be loaded
  return backup.payload;
}

/**
 * Converts core portfolio holdings, transaction records, and user preferences
 * into exportable file formats (CSV, JSON, etc.).
 */
export function exportPortfolio(data: { holdings: any[]; transactions: any[]; settings: any }, format: 'csv' | 'json'): string {
  if (format === 'json') {
    return JSON.stringify(data, null, 2);
  }

  // Generate CSV for holdings
  const headers = ['Stock ID', 'Ticker', 'Shares', 'Average Price', 'Current Value', 'Gain/Loss %'];
  const rows = data.holdings.map(h => [
    h.stockId,
    h.stockTicker,
    h.shares,
    h.averagePrice,
    h.shares * h.averagePrice,
    h.totalGainLossPercent || 0
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(val => `"${val}"`).join(','))
  ].join('\n');

  return csvContent;
}

/**
 * Encrypts sensitive on-device local storage values.
 */
export function encryptLocalData(plainText: string): string {
  return securityService.encryptLocalData(plainText);
}

/**
 * Decrypts sensitive on-device local storage values.
 */
export function decryptLocalData(cipherText: string): string {
  return securityService.decryptLocalData(cipherText);
}
