/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MonitoringStats, Alert } from '../types';
import { MOCK_MONITORING_STATS } from '../mock/mockData';
import { alertService } from './alert.service';
import { ruleEngineService } from './ruleEngine.service';

export const monitoringService = {
  getStats: (): MonitoringStats => {
    const alerts = alertService.getAlerts();
    const rules = ruleEngineService.getRules();
    
    const activeRulesCount = rules.filter(r => r.enabled).length;
    const recentAlertsCount = alerts.filter(a => !a.readStatus).length;
    
    const totalTriggerCount = rules.reduce((acc, r) => acc + r.triggerCount, 0);

    const alertsBySeverity = {
      critical: alerts.filter(a => a.severity === 'critical').length,
      warning: alerts.filter(a => a.severity === 'warning').length,
      info: alerts.filter(a => a.severity === 'info').length,
      success: alerts.filter(a => a.severity === 'success').length
    };

    return {
      activeRulesCount,
      recentAlertsCount,
      processingQueueSize: 0,
      ruleHealthPercent: activeRulesCount > 0 ? Math.round((rules.filter(r => r.status === 'active').length / rules.length) * 100) : 100,
      alertsBySeverity,
      totalTriggerCount
    };
  }
};
