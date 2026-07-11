/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PORTFOLIO_LIMITS } from '../constants/portfolio';

export function isDebtLeverageCompliant(debtToEquityRatio: number, strictness: 'standard' | 'strict'): boolean {
  const ceiling = strictness === 'strict' ? 15 : PORTFOLIO_LIMITS.SHARIAH_DEBT_CEILING;
  return debtToEquityRatio <= ceiling;
}

export function isInterestIncomeCompliant(interestIncomeRatio: number): boolean {
  return interestIncomeRatio <= PORTFOLIO_LIMITS.SHARIAH_INTEREST_INCOME_CEILING;
}

export function isLiquidityCompliant(liquidityRatio: number): boolean {
  return liquidityRatio <= PORTFOLIO_LIMITS.SHARIAH_CASH_LIQUIDITY_CEILING;
}
