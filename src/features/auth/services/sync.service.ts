/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SyncPayload } from '../types';

class SyncService {
  private syncInterval: NodeJS.Timeout | null = null;

  public async pushStateToCloud(userId: string, data: SyncPayload): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock pushing state to cloud
        const storageKey = `amanah_cloud_sync_${userId}`;
        localStorage.setItem(storageKey, JSON.stringify(data));
        resolve(new Date().toISOString());
      }, 700);
    });
  }

  public async pullStateFromCloud(userId: string): Promise<SyncPayload | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const storageKey = `amanah_cloud_sync_${userId}`;
        const data = localStorage.getItem(storageKey);
        if (data) {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            resolve(null);
          }
        } else {
          resolve(null);
        }
      }, 600);
    });
  }

  public startAutoSync(userId: string, getLatestData: () => SyncPayload, onSyncComplete: (syncedAt: string) => void) {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
    }

    // Set interval to sync every 45 seconds automatically
    this.syncInterval = setInterval(async () => {
      const data = getLatestData();
      try {
        const syncedAt = await this.pushStateToCloud(userId, data);
        onSyncComplete(syncedAt);
      } catch (e) {
        console.error('Auto sync failed:', e);
      }
    }, 45000);
  }

  public stopAutoSync() {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }
  }
}

export const syncService = new SyncService();
