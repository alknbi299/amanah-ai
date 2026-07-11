/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type LogCategory = 'application' | 'import' | 'auth' | 'sync' | 'automation' | 'security';
export type LogLevel = 'info' | 'warn' | 'error' | 'fatal';

export interface SystemLog {
  id: string;
  timestamp: string;
  category: LogCategory;
  level: LogLevel;
  message: string;
  details?: string;
}

const STORAGE_KEY = 'amanah_system_logs';

const INITIAL_LOGS: SystemLog[] = [
  {
    id: 'log-001',
    timestamp: new Date(Date.now() - 50000).toISOString(),
    category: 'application',
    level: 'info',
    message: 'Amanah AI Enterprise Container initialized successfully on Cloud Run.',
    details: 'Node.js runtime v20.12.2, Express v4.19.2, Production Mode'
  },
  {
    id: 'log-002',
    timestamp: new Date(Date.now() - 45000).toISOString(),
    category: 'auth',
    level: 'info',
    message: 'Authentication session verified for user Akanbiaziz@gmail.com.',
    details: 'JWT validation signature match. Session expiry: 2026-07-07T06:35:17'
  },
  {
    id: 'log-003',
    timestamp: new Date(Date.now() - 40000).toISOString(),
    category: 'sync',
    level: 'info',
    message: 'Sovereign ledger sync completed with secondary cloud node.',
    details: 'Synced 12 active records. Latency: 124ms'
  },
  {
    id: 'log-004',
    timestamp: new Date(Date.now() - 35000).toISOString(),
    category: 'import',
    level: 'info',
    message: 'CSV File parse initiated for uploaded ledger: sovereign_q2_2026.csv',
    details: 'Sandbox secure parse engine activated.'
  },
  {
    id: 'log-005',
    timestamp: new Date(Date.now() - 30000).toISOString(),
    category: 'import',
    level: 'warn',
    message: 'Unknown column header "Asset Market Name" in CSV import; fell back to automatic match.',
    details: 'Mapped column to "holding_name" safely.'
  },
  {
    id: 'log-006',
    timestamp: new Date(Date.now() - 25000).toISOString(),
    category: 'automation',
    level: 'info',
    message: 'Automation event trigger evaluated: BUAFOODS Debt ratio update.',
    details: 'Trigger count: 4. Generated alert node alt-001.'
  },
  {
    id: 'log-007',
    timestamp: new Date(Date.now() - 15000).toISOString(),
    category: 'security',
    level: 'warn',
    message: 'Unusual rate of API access from client footprint detected (18 requests/sec). No breach action taken.',
    details: 'IP Range: 197.210.0.0/16. Ingestion buffer throttled client slightly.'
  }
];

export const loggingService = {
  getLogs: (): SystemLog[] => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_LOGS));
      return INITIAL_LOGS;
    }
    try {
      return JSON.parse(stored) as SystemLog[];
    } catch {
      return INITIAL_LOGS;
    }
  },

  addLog: (category: LogCategory, level: LogLevel, message: string, details?: string): SystemLog => {
    const logs = loggingService.getLogs();
    const newLog: SystemLog = {
      id: `log-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      category,
      level,
      message,
      details
    };
    const updated = [newLog, ...logs].slice(0, 500); // keep max 500 logs
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    
    // Also log to console in development
    console.log(`[Amanah Log][${category.toUpperCase()}][${level.toUpperCase()}] ${message}`, details || '');
    
    return newLog;
  },

  clearLogs: (): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  }
};
