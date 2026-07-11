/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DataQuality } from '../types';
import { calculateDataQuality, validateProvider } from '../utils';
import { useDataPlatformStore } from '../store/data-platform.store';

export class QualityService {
  /**
   * Retrieves data quality metrics for a given ticker or returns a high-quality default
   */
  getQualityProfile(ticker: string): DataQuality {
    const store = useDataPlatformStore.getState();
    const profile = store.dataQuality[ticker];

    if (profile) return profile;

    // Generate fallback generic profile
    return calculateDataQuality(
      'default-fallback',
      120, // 2 hours stale
      80,  // 80% complete
      85   // 85% reliable
    );
  }

  /**
   * Evaluates active providers for warnings
   */
  getPlatformAnomalies(): string[] {
    const store = useDataPlatformStore.getState();
    const anomalies: string[] = [];

    store.providers.forEach(provider => {
      const { isValid, warnings } = validateProvider(provider);
      if (!isValid || warnings.length > 0) {
        warnings.forEach(w => anomalies.push(`[${provider.name}]: ${w}`));
      }
    });

    return anomalies;
  }
}

export const qualityService = new QualityService();
