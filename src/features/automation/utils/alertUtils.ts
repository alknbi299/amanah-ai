/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Alert, AlertSeverity, AlertPriority, AlertType } from '../types';

/**
 * Evaluates raw system metrics to determine if an alert should be triggered
 */
export function evaluateAlert(
  metricName: string,
  value: number,
  threshold: number,
  comparison: 'greater_than' | 'less_than' | 'equals'
): boolean {
  if (comparison === 'greater_than') return value > threshold;
  if (comparison === 'less_than') return value < threshold;
  return value === threshold;
}

/**
 * Calculates alert severity based on numerical indicators and priority flags
 */
export function calculateSeverity(priority: AlertPriority, isCriticalImpact: boolean): AlertSeverity {
  if (priority === 'critical' || isCriticalImpact) return 'critical';
  if (priority === 'high') return 'warning';
  if (priority === 'medium') return 'info';
  return 'success';
}

/**
 * Prioritizes active alert nodes (e.g. Critical first, then sorted by timestamp)
 */
export function prioritizeAlerts(alerts: Alert[]): Alert[] {
  return [...alerts].sort((a, b) => {
    const priorityWeight = { critical: 4, high: 3, medium: 2, low: 1 };
    const aWeight = priorityWeight[a.priority];
    const bWeight = priorityWeight[b.priority];

    if (aWeight !== bWeight) {
      return bWeight - aWeight; // higher weight first
    }
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(); // newest first
  });
}

/**
 * Groups alerts by their operational AlertType category
 */
export function groupAlerts(alerts: Alert[]): Record<AlertType, Alert[]> {
  const grouped = {} as Record<AlertType, Alert[]>;
  alerts.forEach(alert => {
    if (!grouped[alert.type]) {
      grouped[alert.type] = [];
    }
    grouped[alert.type].push(alert);
  });
  return grouped;
}

/**
 * Marks an alert as read/archived
 */
export function archiveAlert(alerts: Alert[], alertId: string): Alert[] {
  return alerts.map(alert => {
    if (alert.id === alertId) {
      return { ...alert, readStatus: true };
    }
    return alert;
  });
}

/**
 * Synthesizes a structured daily digest briefing
 */
export function generateDigest(alerts: Alert[]): string {
  const criticalCount = alerts.filter(a => a.priority === 'critical' && !a.readStatus).length;
  const warningCount = alerts.filter(a => a.priority === 'high' && !a.readStatus).length;

  return `Daily Sovereign Digest Briefing. Verified ${alerts.length} active event triggers. Found ${criticalCount} critical alerts requiring urgent Shariah compliance reviews, and ${warningCount} standard portfolio rebalance warnings. Ensure active exposure ranges are aligned to AAOIFI frameworks.`;
}
