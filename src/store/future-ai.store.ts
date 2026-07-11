/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';

interface FutureAIState {
  recoveryEngineActive: boolean;
  investmentCommitteeThreshold: number;
  catalystEngineSensitivity: 'conservative' | 'balanced' | 'aggressive';
  setRecoveryActive: (active: boolean) => void;
  setCommitteeThreshold: (threshold: number) => void;
  setCatalystSensitivity: (sensitivity: 'conservative' | 'balanced' | 'aggressive') => void;
}

export const useFutureAIStore = create<FutureAIState>((set) => ({
  recoveryEngineActive: true,
  investmentCommitteeThreshold: 80, // percentage required (80% / 4 agents out of 5)
  catalystEngineSensitivity: 'balanced',
  setRecoveryActive: (active) => set({ recoveryEngineActive: active }),
  setCommitteeThreshold: (threshold) => set({ investmentCommitteeThreshold: threshold }),
  setCatalystSensitivity: (sensitivity) => set({ catalystEngineSensitivity: sensitivity }),
}));
