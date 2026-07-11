/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useDataPlatformStore } from '../store/data-platform.store';
import { providerService } from './provider.service';

export class SyncService {
  /**
   * Triggers an explicit sync of a provider
   */
  async syncProvider(providerId: string, type: 'initial' | 'incremental' | 'manual' = 'manual'): Promise<void> {
    const store = useDataPlatformStore.getState();
    await store.triggerSync(providerId, type);
  }

  /**
   * Triggers global re-synchronization across all active providers
   */
  async syncAllActive(): Promise<void> {
    const store = useDataPlatformStore.getState();
    const activeMapping = store.activeProviderMapping;
    
    // Find unique active provider IDs
    const activeIds = Array.from(new Set(Object.values(activeMapping)));
    
    // Trigger sync for all concurrently
    await Promise.all(activeIds.map(id => this.syncProvider(id, 'incremental')));
  }

  /**
   * Forces local synchronization of pending offline writes when online
   */
  async flushOfflineQueue(): Promise<void> {
    const store = useDataPlatformStore.getState();
    if (store.isOnline && store.offlineQueue.length > 0) {
      await store.syncOfflineQueue();
    }
  }

  /**
   * Processes failed retry items
   */
  async retryFailedJobs(): Promise<void> {
    const store = useDataPlatformStore.getState();
    if (store.isOnline && store.retryQueue.length > 0) {
      await store.processRetryQueue();
    }
  }
}

export const syncService = new SyncService();
