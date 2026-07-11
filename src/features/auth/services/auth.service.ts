/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserProfile, PluggableAuthProvider } from '../types';
import { DEFAULT_MOCK_USER } from '../mock/mockData';

class AuthService {
  private providers: PluggableAuthProvider[] = [
    {
      id: 'google',
      name: 'Google Workspace',
      icon: 'google',
      enabled: false,
      onInit: () => console.log('Google Auth Initialized'),
      onSignIn: async () => { throw new Error('Google Auth not configured.'); }
    },
    {
      id: 'apple',
      name: 'Apple ID',
      icon: 'apple',
      enabled: false,
      onInit: () => console.log('Apple Auth Initialized'),
      onSignIn: async () => { throw new Error('Apple Auth not configured.'); }
    },
    {
      id: 'github',
      name: 'GitHub Secure',
      icon: 'github',
      enabled: false,
      onInit: () => console.log('GitHub Auth Initialized'),
      onSignIn: async () => { throw new Error('GitHub Auth not configured.'); }
    },
    {
      id: 'microsoft',
      name: 'Microsoft Account',
      icon: 'microsoft',
      enabled: false,
      onInit: () => console.log('Microsoft Auth Initialized'),
      onSignIn: async () => { throw new Error('Microsoft Auth not configured.'); }
    }
  ];

  constructor() {
    // Initialize available pluggable modules
    this.providers.forEach(p => p.onInit());
  }

  public getProviders(): PluggableAuthProvider[] {
    return this.providers;
  }

  public async loginWithEmail(email: string, password: string): Promise<UserProfile> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!email.includes('@')) {
          reject(new Error('Please enter a valid email address'));
          return;
        }
        if (password.length < 6) {
          reject(new Error('Password must be at least 6 characters'));
          return;
        }

        // Return mock authenticated user reflecting the specific requested email
        resolve({
          ...DEFAULT_MOCK_USER,
          email: email,
          displayName: email.split('@')[0].toUpperCase(),
          lastLogin: new Date().toISOString()
        });
      }, 800);
    });
  }

  public async registerWithEmail(email: string, password: string, name: string): Promise<UserProfile> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!email.includes('@')) {
          reject(new Error('Please enter a valid email address'));
          return;
        }
        if (password.length < 6) {
          reject(new Error('Password must be at least 6 characters'));
          return;
        }
        if (!name.trim()) {
          reject(new Error('Please enter your full name'));
          return;
        }

        resolve({
          ...DEFAULT_MOCK_USER,
          uid: 'user_created_' + Math.random().toString(36).substring(2, 9),
          email,
          displayName: name,
          createdDate: new Date().toISOString(),
          lastLogin: new Date().toISOString()
        });
      }, 1000);
    });
  }

  public async logout(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 500);
    });
  }
}

export const authService = new AuthService();
