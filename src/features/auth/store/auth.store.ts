/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { AuthState, UserProfile, DeviceInfo, BackupMetadata, SyncPayload } from '../types';
import { authService } from '../services/auth.service';
import { sessionService } from '../services/session.service';
import { profileService } from '../services/profile.service';
import { deviceService } from '../services/device.service';
import { backupService } from '../services/backup.service';
import { securityService } from '../services/security.service';
import { syncService } from '../services/sync.service';

interface AuthStoreState extends AuthState {
  backups: BackupMetadata[];
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => void;
  triggerSync: (getLatestData: () => SyncPayload) => Promise<void>;
  createBackup: (description: string, getLatestData: () => SyncPayload) => Promise<void>;
  deleteBackup: (id: string) => Promise<void>;
  removeDevice: (id: string) => void;
  signOutOtherDevices: () => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthStoreState>((set, get) => ({
  isAuthenticated: false,
  user: null,
  loading: true,
  error: null,
  syncStatus: 'idle',
  lastSyncedAt: null,
  devices: [],
  sessions: [],
  backups: [],

  initialize: () => {
    const session = sessionService.getSession();
    if (session && sessionService.validateSession(session)) {
      const user = profileService.getProfile(session.userId);
      const devices = deviceService.getDevices(session.userId);
      
      set({
        isAuthenticated: true,
        user,
        devices,
        sessions: [session],
        loading: false
      });

      // Load backup history in background
      backupService.getBackups(session.userId).then(backups => {
        set({ backups });
      });
    } else {
      set({ loading: false });
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const user = await authService.loginWithEmail(email, password);
      const session = sessionService.createSession(user.uid, true);
      const devices = deviceService.getDevices(user.uid);
      const backups = await backupService.getBackups(user.uid);
      
      // Update profile in localStorage
      profileService.updateProfile(user.uid, user);
      
      set({
        isAuthenticated: true,
        user,
        devices,
        sessions: [session],
        backups,
        loading: false,
        lastSyncedAt: new Date().toISOString(),
        syncStatus: 'synced'
      });

      securityService.logSecurityEvent(user.uid, 'login_success', 'low');
    } catch (e: any) {
      set({ error: e.message || 'Login failed', loading: false });
      throw e;
    }
  },

  register: async (email, password, name) => {
    set({ loading: true, error: null });
    try {
      const user = await authService.registerWithEmail(email, password, name);
      const session = sessionService.createSession(user.uid, true);
      const devices = deviceService.getDevices(user.uid);
      
      profileService.updateProfile(user.uid, user);
      
      set({
        isAuthenticated: true,
        user,
        devices,
        sessions: [session],
        loading: false,
        lastSyncedAt: new Date().toISOString(),
        syncStatus: 'synced'
      });

      securityService.logSecurityEvent(user.uid, 'login_success', 'low');
    } catch (e: any) {
      set({ error: e.message || 'Registration failed', loading: false });
      throw e;
    }
  },

  logout: async () => {
    const { user } = get();
    if (user) {
      securityService.logSecurityEvent(user.uid, 'data_exported', 'low'); // clean log
    }
    await authService.logout();
    sessionService.clearSession();
    syncService.stopAutoSync();
    
    set({
      isAuthenticated: false,
      user: null,
      devices: [],
      sessions: [],
      backups: [],
      syncStatus: 'idle',
      lastSyncedAt: null
    });
  },

  updateProfile: (updates) => {
    const { user } = get();
    if (!user) return;
    
    const updated = profileService.updateProfile(user.uid, updates);
    set({ user: updated });
    
    securityService.logSecurityEvent(user.uid, 'password_changed', 'medium');
  },

  triggerSync: async (getLatestData) => {
    const { user } = get();
    if (!user) return;

    set({ syncStatus: 'syncing' });
    try {
      const data = getLatestData();
      const syncedAt = await syncService.pushStateToCloud(user.uid, data);
      set({ syncStatus: 'synced', lastSyncedAt: syncedAt });
    } catch (e) {
      set({ syncStatus: 'error' });
    }
  },

  createBackup: async (description, getLatestData) => {
    const { user } = get();
    if (!user) return;

    try {
      const data = getLatestData();
      const newBackup = await backupService.createBackup(user.uid, description, data);
      const updatedBackups = await backupService.getBackups(user.uid);
      
      set({ backups: updatedBackups });
      securityService.logSecurityEvent(user.uid, 'backup_created', 'low');
    } catch (e) {
      console.error('Backup failed:', e);
    }
  },

  deleteBackup: async (id) => {
    const { user } = get();
    if (!user) return;
    
    await backupService.deleteBackup(user.uid, id);
    const updatedBackups = await backupService.getBackups(user.uid);
    set({ backups: updatedBackups });
  },

  removeDevice: (id) => {
    const { user } = get();
    if (!user) return;

    const updated = deviceService.removeDevice(user.uid, id);
    set({ devices: updated });
    securityService.logSecurityEvent(user.uid, 'device_removed', 'medium');
  },

  signOutOtherDevices: () => {
    const { user } = get();
    if (!user) return;

    const updated = deviceService.signOutOtherDevices(user.uid);
    set({ devices: updated });
    securityService.logSecurityEvent(user.uid, 'device_removed', 'high');
  }
}));
