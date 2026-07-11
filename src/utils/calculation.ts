/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function calculateProfitLoss(currentValue: number, costBasis: number): { value: number; percent: number } {
  const value = currentValue - costBasis;
  const percent = costBasis > 0 ? (value / costBasis) * 100 : 0;
  return { value, percent };
}

export function calculateWeightedScore(holdings: { score: number; value: number }[]): number {
  const totalVal = holdings.reduce((sum, h) => sum + h.value, 0);
  if (totalVal === 0) return 0;
  const weightedSum = holdings.reduce((sum, h) => sum + h.score * h.value, 0);
  return weightedSum / totalVal;
}
