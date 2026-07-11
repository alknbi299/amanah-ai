/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignalObject, SignalRelationship } from '../types/signals.types';
import { signalService } from './signal.service';

export interface SignalWithImpact {
  sourceSignal: SignalObject;
  relationship: SignalRelationship;
}

export class SignalRelationshipService {
  /**
   * Retrieves relationships originating from a specific signal.
   */
  public getOutgoingRelationships(signalId: string): SignalRelationship[] {
    const signal = signalService.getSignalById(signalId);
    return signal ? signal.relationships : [];
  }

  /**
   * Finds all signals that have a relationship pointing TO the specified target signal ID.
   */
  public getIncomingRelationships(targetSignalId: string): SignalWithImpact[] {
    const allSignals = signalService.getSignals();
    const incoming: SignalWithImpact[] = [];

    allSignals.forEach(sourceSignal => {
      sourceSignal.relationships.forEach(relationship => {
        if (relationship.targetSignalId === targetSignalId) {
          incoming.push({
            sourceSignal,
            relationship
          });
        }
      });
    });

    return incoming;
  }

  /**
   * Evaluates the net relationship balance of supports vs reduces/opposes.
   */
  public getNetRelationshipInfluence(signalId: string): { supportFactor: number; opposingFactor: number } {
    const incoming = this.getIncomingRelationships(signalId);
    let supportFactor = 0;
    let opposingFactor = 0;

    incoming.forEach(item => {
      const strengthMap = { 'Very Strong': 1.0, 'Strong': 0.8, 'Moderate': 0.5, 'Weak': 0.3, 'Very Weak': 0.1, 'Unknown': 0.0 };
      const strengthVal = strengthMap[item.sourceSignal.strength] || 0;

      if (item.relationship.relationType === 'supports' || item.relationship.relationType === 'reinforces') {
        supportFactor += strengthVal;
      } else if (item.relationship.relationType === 'reduces' || item.relationship.relationType === 'opposes') {
        opposingFactor += strengthVal;
      }
    });

    return {
      supportFactor: Number(supportFactor.toFixed(2)),
      opposingFactor: Number(opposingFactor.toFixed(2))
    };
  }
}

export const signalRelationshipService = new SignalRelationshipService();
