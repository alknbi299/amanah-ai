/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ILiveDataProvider } from '../providers/provider.interface';
import { 
  NGXAdapter, 
  ManualPortfolioAdapter, 
  CSVImportAdapter, 
  FMPAdapter, 
  AlphaVantageAdapter, 
  PolygonAdapter, 
  YahooFinanceAdapter 
} from '../adapters';
import { useDataPlatformStore } from '../store/data-platform.store';

export class ProviderService {
  private providers: Record<string, ILiveDataProvider> = {};

  constructor() {
    this.registerProvider(new NGXAdapter());
    this.registerProvider(new ManualPortfolioAdapter());
    this.registerProvider(new CSVImportAdapter());
    this.registerProvider(new FMPAdapter());
    this.registerProvider(new AlphaVantageAdapter());
    this.registerProvider(new PolygonAdapter());
    this.registerProvider(new YahooFinanceAdapter());
  }

  registerProvider(provider: ILiveDataProvider) {
    this.providers[provider.id] = provider;
  }

  getProvider(id: string): ILiveDataProvider {
    const provider = this.providers[id];
    if (!provider) {
      throw new Error(`Provider with ID '${id}' is not registered in the platform.`);
    }
    return provider;
  }

  /**
   * Resolves the active provider configured for a specific data type
   */
  getActiveProviderFor(dataType: string): ILiveDataProvider {
    const activeMapping = useDataPlatformStore.getState().activeProviderMapping;
    const providerId = activeMapping[dataType];
    
    if (!providerId) {
      throw new Error(`No active provider configured for data type '${dataType}'.`);
    }
    
    return this.getProvider(providerId);
  }

  /**
   * Fetches data with fallback handling. If the primary provider fails, it attempts to
   * recover by falling back to secondary alternatives.
   */
  async executeWithFallback<T>(
    dataType: string,
    operation: (provider: ILiveDataProvider) => Promise<T>,
    fallbackProviderIds: string[] = []
  ): Promise<T> {
    const primary = this.getActiveProviderFor(dataType);
    
    try {
      return await operation(primary);
    } catch (primaryError) {
      console.warn(
        `Primary provider '${primary.id}' failed for type '${dataType}'. Attempting fallbacks...`,
        primaryError
      );
      
      // Iterate through fallback options
      for (const fallbackId of fallbackProviderIds) {
        if (fallbackId === primary.id) continue;
        try {
          const fallbackProvider = this.getProvider(fallbackId);
          if (fallbackProvider.isSupported(dataType)) {
            console.log(`Fallback trigger succeeded. Routed to: '${fallbackId}'`);
            return await operation(fallbackProvider);
          }
        } catch (fallbackError) {
          console.warn(`Fallback provider '${fallbackId}' also failed. Continuing...`, fallbackError);
        }
      }
      
      throw new Error(`Data acquisition failed. Both primary and fallback providers failed for type '${dataType}'.`);
    }
  }
}

export const providerService = new ProviderService();
