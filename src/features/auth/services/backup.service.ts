/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BackupMetadata, SyncPayload } from '../types';
import { MOCK_BACKUPS } from '../mock/mockData';

class BackupService {
  public async getBackups(userId: string): Promise<BackupMetadata[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const stored = localStorage.getItem(`amanah_backups_${userId}`);
        if (stored) {
          try {
            resolve(JSON.parse(stored));
          } catch (e) {
            resolve(MOCK_BACKUPS);
          }
        } else {
          localStorage.setItem(`amanah_backups_${userId}`, JSON.stringify(MOCK_BACKUPS));
          resolve(MOCK_BACKUPS);
        }
      }, 500);
    });
  }

  public async createBackup(userId: string, description: string, payload: SyncPayload): Promise<BackupMetadata> {
    return new Promise(async (resolve) => {
      const currentList = await this.getBackups(userId);
      const nextVersion = currentList.length > 0 ? Math.max(...currentList.map(b => b.version)) + 1 : 1;
      
      const newBackup: BackupMetadata = {
        id: 'backup_' + Math.random().toString(36).substring(2, 9),
        userId,
        version: nextVersion,
        createdAt: new Date().toISOString(),
        sizeBytes: JSON.stringify(payload).length * 2, // approximation of UTF-16 bytes
        description,
        cloudSynced: true,
        payload
      };

      const updatedList = [newBackup, ...currentList];
      localStorage.setItem(`amanah_backups_${userId}`, JSON.stringify(updatedList));
      resolve(newBackup);
    });
  }

  public async deleteBackup(userId: string, backupId: string): Promise<void> {
    const currentList = await this.getBackups(userId);
    const updatedList = currentList.filter(b => b.id !== backupId);
    localStorage.setItem(`amanah_backups_${userId}`, JSON.stringify(updatedList));
  }
}

export const backupService = new BackupService();
