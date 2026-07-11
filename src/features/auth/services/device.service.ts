/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DeviceInfo } from '../types';
import { MOCK_DEVICES } from '../mock/mockData';

class DeviceService {
  public getDevices(userId: string): DeviceInfo[] {
    const stored = localStorage.getItem(`amanah_devices_${userId}`);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return MOCK_DEVICES;
      }
    }
    localStorage.setItem(`amanah_devices_${userId}`, JSON.stringify(MOCK_DEVICES));
    return MOCK_DEVICES;
  }

  public removeDevice(userId: string, deviceId: string): DeviceInfo[] {
    const devices = this.getDevices(userId);
    const updated = devices.filter(d => d.id !== deviceId || d.isCurrent); // Current device cannot be deleted through removeDevice
    localStorage.setItem(`amanah_devices_${userId}`, JSON.stringify(updated));
    return updated;
  }

  public signOutOtherDevices(userId: string): DeviceInfo[] {
    const devices = this.getDevices(userId);
    const updated = devices.filter(d => d.isCurrent);
    localStorage.setItem(`amanah_devices_${userId}`, JSON.stringify(updated));
    return updated;
  }
}

export const deviceService = new DeviceService();
