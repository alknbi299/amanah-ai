/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  avatar: string; // URL or base64 or initials
  country: string;
  preferredCurrency: 'NGN' | 'USD';
  timezone: string;
  themePreference: 'light' | 'dark';
  language: string;
  notificationPreferences: {
    email: boolean;
    push: boolean;
    weeklyDigest: boolean;
    criticalAlerts: boolean;
  };
  investmentRiskPreference: 'conservative' | 'moderate' | 'aggressive';
  portfolioVisibility: 'private' | 'shared' | 'public';
  createdDate: string;
  lastLogin: string;
}

export interface Session {
  sessionId: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
  deviceToken: string;
  isActive: boolean;
}

export interface DeviceInfo {
  id: string;
  name: string;
  type: 'mobile' | 'desktop' | 'tablet';
  os: string;
  browser: string;
  location: string; // e.g. "Lagos, Nigeria" or "London, UK"
  lastActive: string;
  isCurrent: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  lastSyncedAt: string | null;
  devices: DeviceInfo[];
  sessions: Session[];
}

export interface PluggableAuthProvider {
  id: string; // 'google' | 'apple' | 'github' | 'microsoft'
  name: string;
  icon: string;
  enabled: boolean;
  onInit: () => void;
  onSignIn: () => Promise<UserProfile>;
}

export interface SyncPayload {
  portfolio: any;
  transactions: any;
  watchlist: any;
  signals: any;
  recoveryHistory: any;
  knowledgeTimeline: any;
  committeeHistory: any;
  workspacePreferences: any;
  settings: any;
  savedReports: any;
  updatedAt: string;
}

export interface BackupMetadata {
  id: string;
  userId: string;
  version: number;
  createdAt: string;
  sizeBytes: number;
  description: string;
  cloudSynced: boolean;
  payload: SyncPayload;
}
