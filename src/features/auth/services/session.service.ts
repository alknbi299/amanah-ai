/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Session } from '../types';

class SessionService {
  private activeSession: Session | null = null;

  public getSession(): Session | null {
    const cached = localStorage.getItem('amanah_session');
    if (cached) {
      try {
        const session: Session = JSON.parse(cached);
        if (new Date(session.expiresAt) > new Date()) {
          this.activeSession = session;
          return session;
        } else {
          this.clearSession();
        }
      } catch (e) {
        this.clearSession();
      }
    }
    return this.activeSession;
  }

  public createSession(userId: string, rememberMe: boolean = true): Session {
    const duration = rememberMe ? 30 * 24 * 60 * 60 * 1000 : 2 * 60 * 60 * 1000; // 30 days vs 2 hours
    const session: Session = {
      sessionId: 'sess_' + Math.random().toString(36).substring(2, 11),
      userId,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + duration).toISOString(),
      deviceToken: 'tok_' + Math.random().toString(36).substring(2, 15),
      isActive: true,
    };

    this.activeSession = session;
    localStorage.setItem('amanah_session', JSON.stringify(session));
    return session;
  }

  public clearSession(): void {
    this.activeSession = null;
    localStorage.removeItem('amanah_session');
  }

  public validateSession(session: Session | null): boolean {
    if (!session) return false;
    return new Date(session.expiresAt) > new Date() && session.isActive;
  }

  public refreshToken(): string {
    if (!this.activeSession) return '';
    const newExpires = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
    this.activeSession.expiresAt = newExpires;
    localStorage.setItem('amanah_session', JSON.stringify(this.activeSession));
    return this.activeSession.deviceToken;
  }
}

export const sessionService = new SessionService();
