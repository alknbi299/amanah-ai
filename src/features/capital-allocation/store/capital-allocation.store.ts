/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { 
  CapitalAllocationObject, 
  OpportunityRankingItem, 
  RebalanceProposal, 
  SimulatorProjection, 
  WhatIfScenarioInput,
  DCASchedule
} from '../types/capital-allocation.types';
import { capitalAllocationService } from '../services/capitalAllocation.service';
import { opportunityService } from '../services/opportunity.service';
import { cashOptimizerService, CashOptimizationBreakdown } from '../services/cashOptimizer.service';
import { rebalanceService } from '../services/rebalance.service';
import { simulatorService } from '../services/simulator.service';
import { MOCK_DCA_SCHEDULES, INITIAL_CAPITAL_ALLOCATION } from '../mock/capital-allocation.mock';
import { Holding } from '../../../types/portfolio.types';
import { Stock } from '../../../types/stock.types';

interface CapitalAllocationState {
  availableCapital: number;
  riskPreference: 'Low' | 'Medium' | 'High';
  activeTab: 'dashboard' | 'optimizer' | 'rebalance' | 'simulator' | 'dca' | 'what-if';
  
  // What-If Scenario State
  whatIfScenario: WhatIfScenarioInput;
  
  // Custom Simulator State
  simulatedActions: {
    type: 'ADD_CAPITAL' | 'SELL_POSITION' | 'BUY_POSITION' | 'REDUCE_POSITION' | 'DIVIDEND_INFLOW';
    ticker?: string;
    amount: number;
  }[];

  // DCA State
  dcaSchedules: DCASchedule[];

  // Actions
  setAvailableCapital: (amount: number) => void;
  setRiskPreference: (risk: 'Low' | 'Medium' | 'High') => void;
  setActiveTab: (tab: 'dashboard' | 'optimizer' | 'rebalance' | 'simulator' | 'dca' | 'what-if') => void;
  updateWhatIfScenario: (updates: Partial<WhatIfScenarioInput>) => void;
  resetWhatIfScenario: () => void;
  addSimulatedAction: (action: {
    type: 'ADD_CAPITAL' | 'SELL_POSITION' | 'BUY_POSITION' | 'REDUCE_POSITION' | 'DIVIDEND_INFLOW';
    ticker?: string;
    amount: number;
  }) => void;
  removeSimulatedAction: (index: number) => void;
  clearSimulatedActions: () => void;

  // Resolvers (Computing values reactively based on incoming store inputs)
  getCapitalAllocation: (holdings: Holding[], stocks: Stock[]) => CapitalAllocationObject;
  getOpportunityRanking: () => OpportunityRankingItem[];
  getCashBreakdown: () => CashOptimizationBreakdown;
  getRebalanceProposal: (holdings: Holding[], stocks: Stock[]) => RebalanceProposal;
  getSimulationProjection: (holdings: Holding[], stocks: Stock[]) => SimulatorProjection;
  getWhatIfProjection: (holdings: Holding[], stocks: Stock[]) => SimulatorProjection;
}

const DEFAULT_WHAT_IF: WhatIfScenarioInput = {
  additionalCash: 0,
  marketDeclinePercent: 0,
  marketRecoveryPercent: 0,
  dividendReceivedAmount: 0,
  positionSoldTicker: '',
  positionSoldAmount: 0
};

export const useCapitalAllocationStore = create<CapitalAllocationState>((set, get) => ({
  availableCapital: 5000000, // ₦5,000,000 default
  riskPreference: 'Medium',
  activeTab: 'dashboard',
  whatIfScenario: { ...DEFAULT_WHAT_IF },
  simulatedActions: [],
  dcaSchedules: MOCK_DCA_SCHEDULES,

  setAvailableCapital: (amount) => set({ availableCapital: amount }),
  setRiskPreference: (risk) => set({ riskPreference: risk }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  updateWhatIfScenario: (updates) => set((state) => ({
    whatIfScenario: { ...state.whatIfScenario, ...updates }
  })),
  
  resetWhatIfScenario: () => set({ whatIfScenario: { ...DEFAULT_WHAT_IF } }),
  
  addSimulatedAction: (action) => set((state) => ({
    simulatedActions: [...state.simulatedActions, action]
  })),

  removeSimulatedAction: (index) => set((state) => ({
    simulatedActions: state.simulatedActions.filter((_, idx) => idx !== index)
  })),
  
  clearSimulatedActions: () => set({ simulatedActions: [] }),

  // Resolvers
  getCapitalAllocation: (holdings, stocks) => {
    const { availableCapital, riskPreference } = get();
    return capitalAllocationService.getCapitalAllocation(holdings, stocks, availableCapital, riskPreference);
  },

  getOpportunityRanking: () => {
    return opportunityService.getRankedOpportunities();
  },

  getCashBreakdown: () => {
    const { availableCapital, riskPreference } = get();
    return cashOptimizerService.optimizeCash(availableCapital, riskPreference);
  },

  getRebalanceProposal: (holdings, stocks) => {
    const baseAllocation = INITIAL_CAPITAL_ALLOCATION.targetAllocation;
    return rebalanceService.generateRebalanceProposal(holdings, stocks, baseAllocation);
  },

  getSimulationProjection: (holdings, stocks) => {
    const { simulatedActions, availableCapital } = get();
    return simulatorService.runSimulation(holdings, availableCapital, stocks, simulatedActions);
  },

  getWhatIfProjection: (holdings, stocks) => {
    const { whatIfScenario, availableCapital } = get();
    return simulatorService.processWhatIfScenario(holdings, availableCapital, stocks, whatIfScenario);
  }
}));
