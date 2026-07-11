/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DataQuality, ProviderHealth, DataConflict } from '../types';

/**
 * Normalizes price values into uniform floats, handling strings and basic formats
 */
export function normalizePrice(rawPrice: string | number, currency: string = 'NGN'): number {
  if (typeof rawPrice === 'number') {
    return Number(rawPrice.toFixed(2));
  }
  
  if (!rawPrice) return 0;
  
  // Strip common symbols
  const cleaned = rawPrice.replace(/[₦$,\s+]/g, '');
  const parsed = parseFloat(cleaned);
  
  return isNaN(parsed) ? 0 : Number(parsed.toFixed(2));
}

/**
 * Normalizes irregular dates into standard ISO strings or standard date format YYYY-MM-DD
 */
export function normalizeDate(rawDate: string): string {
  if (!rawDate) return new Date().toISOString().split('T')[0];
  
  // Handle strings like "05-Jul-2026 16:30:00"
  try {
    const parsed = Date.parse(rawDate);
    if (!isNaN(parsed)) {
      return new Date(parsed).toISOString().split('T')[0];
    }
  } catch (e) {
    // ignore
  }
  
  return rawDate;
}

/**
 * Merges two records together, returning a single combined record.
 */
export function mergeRecords<T extends Record<string, any>>(recordA: T, recordB: T): T {
  return { ...recordA, ...recordB };
}

/**
 * Detects discrepancies between two providers for the same stock and field
 */
export function detectConflict(
  ticker: string,
  fieldName: string,
  providerA: string,
  valueA: any,
  providerB: string,
  valueB: any
): DataConflict | null {
  if (valueA === valueB) return null;
  
  // Check if they are numbers and within margin of error (e.g. slight floating point diff)
  if (typeof valueA === 'number' && typeof valueB === 'number') {
    const pctDiff = Math.abs(valueA - valueB) / Math.max(valueA, valueB);
    if (pctDiff < 0.001) return null; // Ignore less than 0.1% differences
  }

  // Determine severity
  let severity: 'low' | 'medium' | 'high' = 'medium';
  if (fieldName === 'shariahCompliant') severity = 'high';
  if (fieldName === 'debtToAssets' || fieldName === 'price') severity = 'medium';
  if (fieldName === 'peRatio' || fieldName === 'pbRatio') severity = 'low';

  const explanation = `Data discrepancy flagged on ${ticker} [${fieldName}]. Source '${providerA}' yields '${valueA}', while '${providerB}' yields '${valueB}'.`;

  return {
    id: `cf-gen-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    ticker,
    fieldName,
    providerA,
    valueProviderA: String(valueA),
    providerB,
    valueProviderB: String(valueB),
    severity,
    explanation,
    resolved: false
  };
}

/**
 * Computes completeness, freshness, and reliability scores into a composite quality profile
 */
export function calculateDataQuality(
  sourceName: string,
  freshnessMinutes: number,
  completeness: number,
  reliability: number
): DataQuality {
  // Composite score formula
  const freshnessFactor = Math.max(0, 100 - freshnessMinutes * 0.5); // Decay of 0.5 points per minute
  const compositeConfidence = Math.floor(
    (freshnessFactor * 0.2) + (completeness * 0.4) + (reliability * 0.4)
  );

  let validationStatus: 'VALID' | 'WARNING' | 'INVALID' = 'VALID';
  const validationMessages: string[] = [];

  if (compositeConfidence < 75) {
    validationStatus = 'INVALID';
    validationMessages.push('Composite confidence level has fallen below compliance thresholds.');
  } else if (compositeConfidence < 88 || freshnessMinutes > 60) {
    validationStatus = 'WARNING';
    validationMessages.push('Freshness limits exceeded or incomplete metrics reported.');
  }

  return {
    source: sourceName,
    freshnessMinutes,
    completenessScore: completeness,
    reliabilityScore: reliability,
    lastUpdated: new Date(Date.now() - freshnessMinutes * 60 * 1000).toISOString(),
    validationStatus,
    syncStatus: freshnessMinutes < 30 ? 'SYNCED' : 'PENDING',
    confidenceScore: compositeConfidence,
    validationMessages
  };
}

/**
 * Audits a provider's performance and validates health thresholds
 */
export function validateProvider(provider: ProviderHealth): { isValid: boolean; warnings: string[] } {
  const warnings: string[] = [];
  let isValid = true;

  if (provider.status === 'offline') {
    isValid = false;
    warnings.push(`Provider is completely unreachable: ${provider.errorMessage || 'No error message.'}`);
  }

  if (provider.avgResponseTimeMs > 500) {
    warnings.push(`High API latency detected (${provider.avgResponseTimeMs}ms). Threshold is 500ms.`);
  }

  if (provider.validationErrorsCount > 10) {
    warnings.push(`Elevated schema validation anomalies (${provider.validationErrorsCount} cases).`);
  }

  return {
    isValid,
    warnings
  };
}
