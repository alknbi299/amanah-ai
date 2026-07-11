/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Stock } from '../types/stock.types';
import { isDebtLeverageCompliant, isInterestIncomeCompliant, isLiquidityCompliant } from '../utils/validation';

export interface IScreeningService {
  isCompliant(stock: Stock, strictness?: 'standard' | 'strict'): boolean;
  getScreeningReport(stock: Stock, strictness?: 'standard' | 'strict'): {
    compliant: boolean;
    reasons: string[];
    debtToEquityRatio: number;
    interestIncomeRatio: number;
    liquidityRatio: number;
  };
}

export class ScreeningService implements IScreeningService {
  isCompliant(stock: Stock, strictness: 'standard' | 'strict' = 'standard'): boolean {
    if (stock.halalStatus === 'Non-Halal') return false;
    if (!stock.shariahComplianceDetails) return true;

    const { debtToEquityRatio, interestIncomeRatio, cashAndInterestReceivablesRatio } = stock.shariahComplianceDetails;

    return (
      isDebtLeverageCompliant(debtToEquityRatio, strictness) &&
      isInterestIncomeCompliant(interestIncomeRatio) &&
      isLiquidityCompliant(cashAndInterestReceivablesRatio)
    );
  }

  getScreeningReport(stock: Stock, strictness: 'standard' | 'strict' = 'standard'): {
    compliant: boolean;
    reasons: string[];
    debtToEquityRatio: number;
    interestIncomeRatio: number;
    liquidityRatio: number;
  } {
    const reasons: string[] = [];
    if (stock.halalStatus === 'Non-Halal') {
      reasons.push(`Sector Disqualification: ${stock.halalReason}`);
      return {
        compliant: false,
        reasons,
        debtToEquityRatio: stock.shariahComplianceDetails?.debtToEquityRatio || 0,
        interestIncomeRatio: stock.shariahComplianceDetails?.interestIncomeRatio || 0,
        liquidityRatio: stock.shariahComplianceDetails?.cashAndInterestReceivablesRatio || 0,
      };
    }

    if (!stock.shariahComplianceDetails) {
      return {
        compliant: true,
        reasons: ['No shariah details found; assumed compliant based on core sector.'],
        debtToEquityRatio: 0,
        interestIncomeRatio: 0,
        liquidityRatio: 0,
      };
    }

    const { debtToEquityRatio, interestIncomeRatio, cashAndInterestReceivablesRatio } = stock.shariahComplianceDetails;

    const debtCompliant = isDebtLeverageCompliant(debtToEquityRatio, strictness);
    const interestCompliant = isInterestIncomeCompliant(interestIncomeRatio);
    const liquidityCompliant = isLiquidityCompliant(cashAndInterestReceivablesRatio);

    if (!debtCompliant) {
      reasons.push(`Interest-bearing Debt Leverage of ${debtToEquityRatio}% exceeds the Shariah limit.`);
    }
    if (!interestCompliant) {
      reasons.push(`Interest Income of ${interestIncomeRatio}% exceeds the maximum 5% purification ceiling.`);
    }
    if (!liquidityCompliant) {
      reasons.push(`Cash & Liquidity receivables ratio of ${cashAndInterestReceivablesRatio}% exceeds the 33% ceiling.`);
    }

    return {
      compliant: debtCompliant && interestCompliant && liquidityCompliant,
      reasons: reasons.length > 0 ? reasons : ['All Shariah financial ratios conform fully to AAOIFI limits.'],
      debtToEquityRatio,
      interestIncomeRatio,
      liquidityRatio: cashAndInterestReceivablesRatio,
    };
  }
}

export const screeningService = new ScreeningService();
