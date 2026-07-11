/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Alert, AutomationRule } from '../types';
import { alertService } from './alert.service';
import { ruleEngineService } from './ruleEngine.service';

export const automationService = {
  /**
   * Processes a real-time event and evaluates active automation rules to generate alerts
   */
  triggerEvent: async (
    eventType: string,
    payload: {
      holding?: string;
      title: string;
      summary: string;
      explanation: string;
      recommendation: string;
      supportingEvidence: string;
      severity: 'info' | 'warning' | 'critical' | 'success';
      priority: 'low' | 'medium' | 'high' | 'critical';
    }
  ): Promise<Alert | null> => {
    // 1. Check if relevant rule is enabled
    const rules = ruleEngineService.getRules();
    const matchingRule = rules.find(r => r.type === eventType && r.enabled);

    if (!matchingRule) {
      console.log(`Automation Service: Event ${eventType} ignored. No active/enabled rule matching.`);
      return null;
    }

    // 2. Generate and store the alert
    const newAlert = alertService.addAlert({
      type: matchingRule.type,
      priority: payload.priority,
      severity: payload.severity,
      title: payload.title,
      summary: payload.summary,
      explanation: payload.explanation,
      recommendation: payload.recommendation,
      supportingEvidence: payload.supportingEvidence,
      relatedHolding: payload.holding,
      actionRequired: payload.priority === 'critical' || payload.priority === 'high',
      confidence: 100
    });

    // 3. Update the triggering metadata
    ruleEngineService.updateRuleTriggerCount(matchingRule.id);

    return newAlert;
  }
};
