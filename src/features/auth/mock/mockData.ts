/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserProfile, DeviceInfo, BackupMetadata } from '../types';

export const DEFAULT_MOCK_USER: UserProfile = {
  uid: 'user_amanah_0912',
  displayName: 'Akanbi Aziz',
  email: 'Akanbiaziz@gmail.com',
  avatar: 'AA',
  country: 'Nigeria',
  preferredCurrency: 'NGN',
  timezone: 'Africa/Lagos',
  themePreference: 'dark',
  language: 'English',
  notificationPreferences: {
    email: true,
    push: true,
    weeklyDigest: false,
    criticalAlerts: true
  },
  investmentRiskPreference: 'moderate',
  portfolioVisibility: 'private',
  createdDate: '2026-01-15T08:00:00Z',
  lastLogin: '2026-07-06T05:54:54-07:00'
};

export const MOCK_DEVICES: DeviceInfo[] = [
  {
    id: 'dev_macbook_pro',
    name: 'MacBook Pro 16"',
    type: 'desktop',
    os: 'macOS Sonoma',
    browser: 'Chrome 125',
    location: 'Lagos, Nigeria',
    lastActive: '2026-07-06T06:04:29-07:00',
    isCurrent: true
  },
  {
    id: 'dev_iphone_15_pro',
    name: 'iPhone 15 Pro Max',
    type: 'mobile',
    os: 'iOS 17.5',
    browser: 'Safari',
    location: 'Abuja, Nigeria',
    lastActive: '2026-07-05T20:12:00-07:00',
    isCurrent: false
  },
  {
    id: 'dev_ipad_pro',
    name: 'iPad Pro 11"',
    type: 'tablet',
    os: 'iPadOS 17.5',
    browser: 'Safari Mobile',
    location: 'London, UK',
    lastActive: '2026-07-01T14:45:00-07:00',
    isCurrent: false
  }
];

export const MOCK_BACKUPS: BackupMetadata[] = [
  {
    id: 'backup_v2_auto',
    userId: 'user_amanah_0912',
    version: 2,
    createdAt: '2026-07-05T18:00:00Z',
    sizeBytes: 154200,
    description: 'Scheduled Auto-Backup',
    cloudSynced: true,
    payload: {
      portfolio: {},
      transactions: [],
      watchlist: [],
      signals: [],
      recoveryHistory: [],
      knowledgeTimeline: [],
      committeeHistory: [],
      workspacePreferences: {},
      settings: {},
      savedReports: [],
      updatedAt: '2026-07-05T18:00:00Z'
    }
  },
  {
    id: 'backup_v1_manual',
    userId: 'user_amanah_0912',
    version: 1,
    createdAt: '2026-07-02T12:00:00Z',
    sizeBytes: 148500,
    description: 'Pre-Deployment Manual Snapshot',
    cloudSynced: true,
    payload: {
      portfolio: {},
      transactions: [],
      watchlist: [],
      signals: [],
      recoveryHistory: [],
      knowledgeTimeline: [],
      committeeHistory: [],
      workspacePreferences: {},
      settings: {},
      savedReports: [],
      updatedAt: '2026-07-02T12:00:00Z'
    }
  }
];
