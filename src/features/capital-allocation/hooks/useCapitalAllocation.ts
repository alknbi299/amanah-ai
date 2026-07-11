/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCapitalAllocationStore } from '../store/capital-allocation.store';
import { usePortfolioStore } from '../../../store/portfolioStore';

export function useCapitalAllocation() {
  const portfolio = usePortfolioStore();
  const allocationStore = useCapitalAllocationStore();

  const holdings = portfolio.holdings;
  const stocks = portfolio.stocks;

  // Resolved values based on active portfolio values and current allocation state
  const capitalAllocation = allocationStore.getCapitalAllocation(holdings, stocks);
  const opportunityRanking = allocationStore.getOpportunityRanking();
  const cashBreakdown = allocationStore.getCashBreakdown();
  const rebalanceProposal = allocationStore.getRebalanceProposal(holdings, stocks);
  const simulationProjection = allocationStore.getSimulationProjection(holdings, stocks);
  const whatIfProjection = allocationStore.getWhatIfProjection(holdings, stocks);

  return {
    // Current portfolio stats for baseline comparisons
    holdings,
    stocks,
    portfolioStats: portfolio.getPortfolioStats(),

    // Allocation State & Configuration
    availableCapital: allocationStore.availableCapital,
    riskPreference: allocationStore.riskPreference,
    activeTab: allocationStore.activeTab,
    whatIfScenario: allocationStore.whatIfScenario,
    simulatedActions: allocationStore.simulatedActions,
    dcaSchedules: allocationStore.dcaSchedules,

    // Actions
    setAvailableCapital: allocationStore.setAvailableCapital,
    setRiskPreference: allocationStore.setRiskPreference,
    setActiveTab: allocationStore.setActiveTab,
    updateWhatIfScenario: allocationStore.updateWhatIfScenario,
    resetWhatIfScenario: allocationStore.resetWhatIfScenario,
    addSimulatedAction: allocationStore.addSimulatedAction,
    removeSimulatedAction: allocationStore.removeSimulatedAction,
    clearSimulatedActions: allocationStore.clearSimulatedActions,

    // Resolved outputs
    capitalAllocation,
    opportunityRanking,
    cashBreakdown,
    rebalanceProposal,
    simulationProjection,
    whatIfProjection
  };
}
