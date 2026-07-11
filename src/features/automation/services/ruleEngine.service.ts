/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AutomationRule } from '../types';
import { INITIAL_MOCK_RULES } from '../mock/mockData';

const STORAGE_KEY = 'amanah_automation_rules';

export const ruleEngineService = {
  getRules: (): AutomationRule[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_RULES));
      return INITIAL_MOCK_RULES;
    }
    try {
      return JSON.parse(data) as AutomationRule[];
    } catch {
      return INITIAL_MOCK_RULES;
    }
  },

  saveRules: (rules: AutomationRule[]): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rules));
  },

  toggleRule: (ruleId: string): AutomationRule[] => {
    const current = ruleEngineService.getRules();
    const updated = current.map((rule): AutomationRule => {
      if (rule.id === ruleId) {
        const nextEnabled = !rule.enabled;
        return { 
          ...rule, 
          enabled: nextEnabled,
          status: nextEnabled ? 'active' : 'paused'
        };
      }
      return rule;
    });
    ruleEngineService.saveRules(updated);
    return updated;
  },

  updateRuleTriggerCount: (ruleId: string): void => {
    const current = ruleEngineService.getRules();
    const updated = current.map(rule => {
      if (rule.id === ruleId) {
        return {
          ...rule,
          triggerCount: rule.triggerCount + 1,
          lastTriggered: new Date().toISOString()
        };
      }
      return rule;
    });
    ruleEngineService.saveRules(updated);
  },

  resetAllRules: (): AutomationRule[] => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_RULES));
    return INITIAL_MOCK_RULES;
  }
};
