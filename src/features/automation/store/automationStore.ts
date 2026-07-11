/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { Alert, AutomationRule, NotificationPreferences, DailyDigest, WeeklyReview, MonitoringStats } from '../types';
import { alertService } from '../services/alert.service';
import { ruleEngineService } from '../services/ruleEngine.service';
import { digestService } from '../services/digest.service';
import { monitoringService } from '../services/monitoring.service';
import { notificationPreferencesService } from '../services/notificationPreferences.service';
import { automationService } from '../services/automation.service';

interface AutomationState {
  alerts: Alert[];
  rules: AutomationRule[];
  preferences: NotificationPreferences;
  dailyDigests: DailyDigest[];
  weeklyReviews: WeeklyReview[];
  stats: MonitoringStats;
  selectedAlert: Alert | null;
  activeTab: 'alerts' | 'rules' | 'preferences' | 'digest' | 'monitoring';
  alertFilter: 'all' | 'unread' | 'critical' | 'portfolio' | 'watchlist' | 'archived';

  // Loaders
  loadAll: () => void;
  setSelectedAlert: (alert: Alert | null) => void;
  setActiveTab: (tab: 'alerts' | 'rules' | 'preferences' | 'digest' | 'monitoring') => void;
  setAlertFilter: (filter: 'all' | 'unread' | 'critical' | 'portfolio' | 'watchlist' | 'archived') => void;

  // Alert Actions
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteAlert: (id: string) => void;
  triggerMockEvent: (type: string, data: any) => Promise<void>;

  // Rules Actions
  toggleRule: (id: string) => void;
  resetAllRules: () => void;

  // Preferences Actions
  updatePreferences: (prefs: Partial<NotificationPreferences>) => void;

  // Digest Generator Actions
  generateNewDaily: (portfolioValue: number, purityRatio: number) => void;
  generateNewWeekly: () => void;
}

export const useAutomationStore = create<AutomationState>((set, get) => ({
  alerts: [],
  rules: [],
  preferences: {
    inApp: true,
    email: false,
    push: false,
    dailyDigest: true,
    weeklySummary: true,
    criticalOnly: false,
    quietHoursEnabled: true,
    quietHoursStart: '22:00',
    quietHoursEnd: '07:00',
    timezone: 'Africa/Lagos'
  },
  dailyDigests: [],
  weeklyReviews: [],
  stats: {
    activeRulesCount: 0,
    recentAlertsCount: 0,
    processingQueueSize: 0,
    ruleHealthPercent: 100,
    alertsBySeverity: { critical: 0, warning: 0, info: 0, success: 0 },
    totalTriggerCount: 0
  },
  selectedAlert: null,
  activeTab: 'alerts',
  alertFilter: 'all',

  loadAll: () => {
    const alerts = alertService.getAlerts();
    const rules = ruleEngineService.getRules();
    const preferences = notificationPreferencesService.getPreferences();
    const dailyDigests = digestService.getDailyDigests();
    const weeklyReviews = digestService.getWeeklyReviews();
    const stats = monitoringService.getStats();

    set({
      alerts,
      rules,
      preferences,
      dailyDigests,
      weeklyReviews,
      stats
    });
  },

  setSelectedAlert: (alert) => set({ selectedAlert: alert }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setAlertFilter: (filter) => set({ alertFilter: filter }),

  markAsRead: (id) => {
    const updatedAlerts = alertService.markAsRead(id);
    const stats = monitoringService.getStats();
    
    // Update selectedAlert if it's the one we marked as read
    const currentSelected = get().selectedAlert;
    const newSelected = currentSelected && currentSelected.id === id 
      ? { ...currentSelected, readStatus: true } 
      : currentSelected;

    set({ alerts: updatedAlerts, stats, selectedAlert: newSelected });
  },

  markAllAsRead: () => {
    const updatedAlerts = alertService.markAllAsRead();
    const stats = monitoringService.getStats();
    
    const currentSelected = get().selectedAlert;
    const newSelected = currentSelected 
      ? { ...currentSelected, readStatus: true } 
      : null;

    set({ alerts: updatedAlerts, stats, selectedAlert: newSelected });
  },

  deleteAlert: (id) => {
    const updatedAlerts = alertService.deleteAlert(id);
    const stats = monitoringService.getStats();
    const currentSelected = get().selectedAlert;
    const newSelected = currentSelected && currentSelected.id === id ? null : currentSelected;
    
    set({ alerts: updatedAlerts, stats, selectedAlert: newSelected });
  },

  triggerMockEvent: async (type, payload) => {
    const newAlert = await automationService.triggerEvent(type as any, payload);
    if (newAlert) {
      // Reload entire store to pull fresh rule stats, stats dashboard, etc.
      get().loadAll();
    }
  },

  toggleRule: (id) => {
    const rules = ruleEngineService.toggleRule(id);
    const stats = monitoringService.getStats();
    set({ rules, stats });
  },

  resetAllRules: () => {
    const rules = ruleEngineService.resetAllRules();
    const stats = monitoringService.getStats();
    set({ rules, stats });
  },

  updatePreferences: (newPrefs) => {
    const updated = { ...get().preferences, ...newPrefs };
    notificationPreferencesService.savePreferences(updated);
    set({ preferences: updated });
  },

  generateNewDaily: (portfolioValue, purityRatio) => {
    digestService.generateDynamicDailyDigest(portfolioValue, purityRatio);
    const dailyDigests = digestService.getDailyDigests();
    set({ dailyDigests });
  },

  generateNewWeekly: () => {
    digestService.generateDynamicWeeklyReview();
    const weeklyReviews = digestService.getWeeklyReviews();
    set({ weeklyReviews });
  }
}));
