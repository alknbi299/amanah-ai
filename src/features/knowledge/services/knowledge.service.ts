/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KnowledgeEvent, KnowledgeEventType, KnowledgeEntityType } from '../types/knowledge.types';
import { mockKnowledgeEvents } from '../mock/knowledge.mock';
import { mergeKnowledge, sortTimeline } from '../utils/knowledge.utils';

class KnowledgeService {
  private events: KnowledgeEvent[] = [...mockKnowledgeEvents];

  public getEvents(): KnowledgeEvent[] {
    return sortTimeline(this.events);
  }

  public getEventById(id: string): KnowledgeEvent | undefined {
    return this.events.find(e => e.id === id);
  }

  public getEventsByEntity(entityType: KnowledgeEntityType, entityId: string): KnowledgeEvent[] {
    return this.events.filter(e => e.entityType === entityType && e.entityId === entityId);
  }

  public queryKnowledgeBase(query: string, filters?: {
    eventType?: KnowledgeEventType | 'ALL';
    entityType?: KnowledgeEntityType | 'ALL';
    importance?: string | 'ALL';
    tag?: string;
  }): KnowledgeEvent[] {
    let result = [...this.events];

    if (query) {
      const q = query.toLowerCase().trim();
      result = result.filter(e => 
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.details.toLowerCase().includes(q) ||
        e.entityId.toLowerCase().includes(q) ||
        e.source.toLowerCase().includes(q) ||
        e.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    if (filters) {
      if (filters.eventType && filters.eventType !== 'ALL') {
        result = result.filter(e => e.eventType === filters.eventType);
      }
      if (filters.entityType && filters.entityType !== 'ALL') {
        result = result.filter(e => e.entityType === filters.entityType);
      }
      if (filters.importance && filters.importance !== 'ALL') {
        result = result.filter(e => e.importance === filters.importance);
      }
      if (filters.tag) {
        const t = filters.tag.toLowerCase();
        result = result.filter(e => e.tags.some(tag => tag.toLowerCase() === t));
      }
    }

    return sortTimeline(result);
  }

  public logEvent(event: Omit<KnowledgeEvent, 'id' | 'timestamp'>): KnowledgeEvent {
    const newEvent: KnowledgeEvent = {
      ...event,
      id: `KE-${String(this.events.length + 1).padStart(3, '0')}`,
      timestamp: Date.now()
    };
    this.events = mergeKnowledge(this.events, [newEvent]);
    return newEvent;
  }

  public getAllTags(): string[] {
    const tagsSet = new Set<string>();
    this.events.forEach(e => e.tags.forEach(t => tagsSet.add(t)));
    return Array.from(tagsSet);
  }
}

export const knowledgeService = new KnowledgeService();
