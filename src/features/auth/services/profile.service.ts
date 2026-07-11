/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserProfile } from '../types';
import { DEFAULT_MOCK_USER } from '../mock/mockData';

class ProfileService {
  public getProfile(userId: string): UserProfile {
    const cached = localStorage.getItem(`amanah_profile_${userId}`);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        // Fallback
      }
    }
    return { ...DEFAULT_MOCK_USER, uid: userId };
  }

  public updateProfile(userId: string, updates: Partial<UserProfile>): UserProfile {
    const current = this.getProfile(userId);
    const updated = {
      ...current,
      ...updates,
      uid: userId // ensure UID never changes
    };
    localStorage.setItem(`amanah_profile_${userId}`, JSON.stringify(updated));
    return updated;
  }

  public deleteProfileData(userId: string): void {
    localStorage.removeItem(`amanah_profile_${userId}`);
    localStorage.removeItem(`amanah_cloud_sync_${userId}`);
  }
}

export const profileService = new ProfileService();
