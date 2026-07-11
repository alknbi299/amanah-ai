/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface IFutureRepository {
  initConnection(): Promise<boolean>;
  syncData(): Promise<boolean>;
}

export class FutureRepository implements IFutureRepository {
  async initConnection(): Promise<boolean> {
    // Contract placeholder for future supabase or firebase connection initialization
    return true;
  }

  async syncData(): Promise<boolean> {
    return true;
  }
}

export const futureRepository = new FutureRepository();
