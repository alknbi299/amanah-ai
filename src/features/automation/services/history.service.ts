/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Alert } from '../types';
import { alertService } from './alert.service';

export const historyService = {
  getAlertHistory: (): Alert[] => {
    // History is simply the list of alerts (both read and unread) sorted chronologically
    const alerts = alertService.getAlerts();
    return [...alerts].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  },

  getArchivedAlerts: (): Alert[] => {
    const alerts = alertService.getAlerts();
    return alerts.filter(a => a.readStatus);
  },

  getUnreadAlerts: (): Alert[] => {
    const alerts = alertService.getAlerts();
    return alerts.filter(a => !a.readStatus);
  }
};
