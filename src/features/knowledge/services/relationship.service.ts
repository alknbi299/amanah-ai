/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KnowledgeRelationship, KnowledgeEvent, RelationshipType } from '../types/knowledge.types';
import { mockKnowledgeRelationships } from '../mock/knowledge.mock';
import { knowledgeService } from './knowledge.service';
import { linkKnowledge } from '../utils/knowledge.utils';

export interface GraphNode {
  id: string;
  label: string;
  type: string;
  event?: KnowledgeEvent;
}

export interface GraphEdge {
  source: string;
  target: string;
  relationship: RelationshipType;
  description: string;
}

class RelationshipService {
  private relationships: KnowledgeRelationship[] = [...mockKnowledgeRelationships];

  public getRelationships(): KnowledgeRelationship[] {
    return this.relationships;
  }

  /**
   * Links two entities together in the knowledge base.
   */
  public createRelationship(
    sourceId: string, 
    targetId: string, 
    relationshipType: RelationshipType, 
    description: string
  ): void {
    const edge: KnowledgeRelationship = {
      sourceId,
      targetId,
      relationship: relationshipType,
      description
    };
    this.relationships = linkKnowledge(edge, this.relationships);
  }

  /**
   * Retrieves relationships where the given entity/event is either the source or the target.
   */
  public getConnectionsForEntity(id: string): KnowledgeRelationship[] {
    const idUpper = id.toUpperCase();
    return this.relationships.filter(
      r => r.sourceId.toUpperCase() === idUpper || r.targetId.toUpperCase() === idUpper
    );
  }

  /**
   * Returns fully detailed connected events, showing what supports/contradicts/caused this event.
   */
  public getDetailedConnections(eventId: string): Array<{
    relationship: RelationshipType;
    description: string;
    event: KnowledgeEvent;
    direction: 'outbound' | 'inbound';
  }> {
    const connections = this.getConnectionsForEntity(eventId);
    const result: Array<{
      relationship: RelationshipType;
      description: string;
      event: KnowledgeEvent;
      direction: 'outbound' | 'inbound';
    }> = [];

    connections.forEach(r => {
      const isSource = r.sourceId.toLowerCase() === eventId.toLowerCase();
      const peerId = isSource ? r.targetId : r.sourceId;
      const peerEvent = knowledgeService.getEventById(peerId);

      if (peerEvent) {
        result.push({
          relationship: r.relationship,
          description: r.description,
          event: peerEvent,
          direction: isSource ? 'outbound' : 'inbound'
        });
      }
    });

    return result;
  }

  /**
   * Compiles nodes and edges for rendering an interactive graph view.
   */
  public compileGraphData(centerEventId?: string): { nodes: GraphNode[]; edges: GraphEdge[] } {
    const nodesMap = new Map<string, GraphNode>();
    const edges: GraphEdge[] = [];
    const relationsToCompile = centerEventId 
      ? this.getConnectionsForEntity(centerEventId)
      : this.relationships;

    // Add center event first if specified
    if (centerEventId) {
      const centerEvent = knowledgeService.getEventById(centerEventId);
      if (centerEvent) {
        nodesMap.set(centerEvent.id, {
          id: centerEvent.id,
          label: centerEvent.title,
          type: centerEvent.eventType,
          event: centerEvent
        });
      }
    }

    relationsToCompile.forEach(r => {
      const srcEvent = knowledgeService.getEventById(r.sourceId);
      const tgtEvent = knowledgeService.getEventById(r.targetId);

      if (srcEvent) {
        nodesMap.set(srcEvent.id, {
          id: srcEvent.id,
          label: srcEvent.title,
          type: srcEvent.eventType,
          event: srcEvent
        });
      } else {
        // Fallback for raw entities like "DANGCEM" that aren't specific events
        nodesMap.set(r.sourceId, {
          id: r.sourceId,
          label: r.sourceId,
          type: 'Entity'
        });
      }

      if (tgtEvent) {
        nodesMap.set(tgtEvent.id, {
          id: tgtEvent.id,
          label: tgtEvent.title,
          type: tgtEvent.eventType,
          event: tgtEvent
        });
      } else {
        nodesMap.set(r.targetId, {
          id: r.targetId,
          label: r.targetId,
          type: 'Entity'
        });
      }

      edges.push({
        source: r.sourceId,
        target: r.targetId,
        relationship: r.relationship,
        description: r.description
      });
    });

    return {
      nodes: Array.from(nodesMap.values()),
      edges
    };
  }
}

export const relationshipService = new RelationshipService();
