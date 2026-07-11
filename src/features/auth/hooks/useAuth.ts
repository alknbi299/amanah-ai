/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useAuthStore } from '../store/auth.store';

export function useAuth() {
  const authState = useAuthStore();
  
  return {
    isAuthenticated: authState.isAuthenticated,
    user: authState.user,
    loading: authState.loading,
    error: authState.error,
    syncStatus: authState.syncStatus,
    lastSyncedAt: authState.lastSyncedAt,
    devices: authState.devices,
    sessions: authState.sessions,
    backups: authState.backups,
    
    login: authState.login,
    register: authState.register,
    logout: authState.logout,
    updateProfile: authState.updateProfile,
    triggerSync: authState.triggerSync,
    createBackup: authState.createBackup,
    deleteBackup: authState.deleteBackup,
    removeDevice: authState.removeDevice,
    signOutOtherDevices: authState.signOutOtherDevices,
    initialize: authState.initialize,
  };
}
