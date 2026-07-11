/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Alert } from '../types';
import { INITIAL_MOCK_ALERTS } from '../mock/mockData';
import { prioritizeAlerts } from '../utils/alertUtils';

const STORAGE_KEY = 'amanah_automation_alerts';

export const alertService = {
  getAlerts: (): Alert[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_ALERTS));
      return prioritizeAlerts(INITIAL_MOCK_ALERTS);
    }
    try {
      const parsed = JSON.parse(data) as Alert[];
      return prioritizeAlerts(parsed);
    } catch {
      return prioritizeAlerts(INITIAL_MOCK_ALERTS);
    }
  },

  saveAlerts: (alerts: Alert[]): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
  },

  markAsRead: (alertId: string): Alert[] => {
    const current = alertService.getAlerts();
    const updated = current.map(alert => 
      alert.id === alertId ? { ...alert, readStatus: true } : alert
    );
    alertService.saveAlerts(updated);
    return prioritizeAlerts(updated);
  },

  markAllAsRead: (): Alert[] => {
    const current = alertService.getAlerts();
    const updated = current.map(alert => ({ ...alert, readStatus: true }));
    alertService.saveAlerts(updated);
    return prioritizeAlerts(updated);
  },

  addAlert: (alert: Omit<Alert, 'id' | 'timestamp' | 'readStatus'>): Alert => {
    const current = alertService.getAlerts();
    const newAlert: Alert = {
      ...alert,
      id: `alt-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      readStatus: false
    };
    const updated = [newAlert, ...current];
    alertService.saveAlerts(updated);
    return newAlert;
  },

  deleteAlert: (alertId: string): Alert[] => {
    const current = alertService.getAlerts();
    const updated = current.filter(alert => alert.id !== alertId);
    alertService.saveAlerts(updated);
    return prioritizeAlerts(updated);
  }
};
