/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CacheItem, OfflineQueueItem } from '../types';
import { useDataPlatformStore } from '../store/data-platform.store';

export class CacheService {
  private memoryCache: Record<string, CacheItem<any>> = {};

  /**
   * Reads data from cache. If expired or missing, returns null.
   */
  get<T>(key: string): T | null {
    const item = this.memoryCache[key];
    if (!item) return null;

    const now = new Date();
    const expires = new Date(item.expiresAt);
    
    if (now > expires) {
      console.log(`Cache entry expired for: ${key}`);
      delete this.memoryCache[key];
      return null;
    }

    return item.data as T;
  }

  /**
   * Writes data into local memory cache with specified TTL in seconds
   */
  set<T>(key: string, data: T, ttlSeconds: number = 300): void {
    const now = new Date();
    const expiresAt = new Date(now.getTime() + ttlSeconds * 1000);
    
    this.memoryCache[key] = {
      data,
      cachedAt: now.toISOString(),
      expiresAt: expiresAt.toISOString()
    };
  }

  /**
   * Invalidates a specific cache key
   */
  invalidate(key: string): void {
    delete this.memoryCache[key];
  }

  /**
   * Flushes all cached items
   */
  clear(): void {
    this.memoryCache = {};
  }

  /**
   * Adds an item to the pending offline write queue
   */
  queueOfflineWrite(action: OfflineQueueItem['action'], payload: any): void {
    useDataPlatformStore.getState().addOfflineQueueItem(action, payload);
  }

  /**
   * Retrieves current stats about cache memory allocations
   */
  getCacheStats() {
    const keys = Object.keys(this.memoryCache);
    const expiredCount = keys.filter(k => new Date() > new Date(this.memoryCache[k].expiresAt)).length;
    
    return {
      totalKeys: keys.length,
      activeKeys: keys.length - expiredCount,
      expiredKeys: expiredCount
    };
  }
}

export const cacheService = new CacheService();
