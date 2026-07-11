/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SecurityEventLog {
  id: string;
  timestamp: string;
  eventType: 'login_success' | 'login_failed' | 'password_changed' | 'backup_created' | 'device_removed' | 'data_exported';
  ipAddress: string;
  deviceInfo: string;
  severity: 'low' | 'medium' | 'high';
}

class SecurityService {
  private auditLogs: SecurityEventLog[] = [];

  public encryptLocalData(plainText: string): string {
    // Obfuscation / simulated local symmetric encryption for demo/preview storage
    const encoded = btoa(encodeURIComponent(plainText));
    return `enc_v1::${encoded}`;
  }

  public decryptLocalData(cipherText: string): string {
    if (!cipherText.startsWith('enc_v1::')) {
      return cipherText;
    }
    try {
      const raw = cipherText.replace('enc_v1::', '');
      return decodeURIComponent(atob(raw));
    } catch (e) {
      return cipherText;
    }
  }

  public generateCsrfToken(): string {
    return 'csrf_' + Math.random().toString(36).substring(2, 15);
  }

  public async logSecurityEvent(
    userId: string,
    eventType: SecurityEventLog['eventType'],
    severity: SecurityEventLog['severity'] = 'low'
  ): Promise<SecurityEventLog> {
    const log: SecurityEventLog = {
      id: 'evt_' + Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString(),
      eventType,
      ipAddress: '197.210.8.212', // Simulation
      deviceInfo: navigator.userAgent.substring(0, 80),
      severity
    };
    
    this.auditLogs = [log, ...this.auditLogs].slice(0, 100);
    // Persist logs in localStorage for active user context
    const key = `amanah_security_logs_${userId}`;
    localStorage.setItem(key, JSON.stringify(this.auditLogs));
    
    return log;
  }

  public getSecurityLogs(userId: string): SecurityEventLog[] {
    const key = `amanah_security_logs_${userId}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        this.auditLogs = JSON.parse(stored);
      } catch (e) {
        // Fallback
      }
    }
    if (this.auditLogs.length === 0) {
      // Seed some mock security events
      this.auditLogs = [
        {
          id: 'evt_init_1',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          eventType: 'login_success',
          ipAddress: '197.210.8.212',
          deviceInfo: 'MacBook Pro Chrome 125',
          severity: 'low'
        },
        {
          id: 'evt_init_2',
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          eventType: 'backup_created',
          ipAddress: '197.210.8.212',
          deviceInfo: 'MacBook Pro Chrome 125',
          severity: 'low'
        }
      ];
      localStorage.setItem(key, JSON.stringify(this.auditLogs));
    }
    return this.auditLogs;
  }
}

export const securityService = new SecurityService();
