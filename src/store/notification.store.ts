/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'alert' | 'success';
  timestamp: string;
  read: boolean;
}

interface NotificationState {
  notifications: NotificationItem[];
  addNotification: (notification: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  clearAll: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [
    {
      id: '1',
      title: 'Shariah Audit Completed',
      message: 'DANGCEM quarterly Shariah compliance ratio has been re-verified. Debt ratio remains robust at 14.2%.',
      type: 'success',
      timestamp: new Date().toLocaleDateString(),
      read: false,
    },
    {
      id: '2',
      title: 'Compliance Advisory Notice',
      message: 'ZENITHBANK remains flagged as Non-Halal. Avoid inclusion in Shariah capital portfolios.',
      type: 'warning',
      timestamp: new Date().toLocaleDateString(),
      read: true,
    }
  ],
  addNotification: (item) => {
    set((state) => ({
      notifications: [
        {
          ...item,
          id: Math.random().toString(36).substring(7),
          timestamp: new Date().toLocaleDateString(),
          read: false,
        },
        ...state.notifications,
      ],
    }));
  },
  markAsRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  },
  clearAll: () => {
    set({ notifications: [] });
  },
}));
