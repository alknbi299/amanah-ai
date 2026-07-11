/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KnowledgeEvent, KnowledgeEventType } from '../types/knowledge.types';
import { knowledgeService } from './knowledge.service';
import { buildTimeline } from '../utils/knowledge.utils';

export interface TimelineGroup {
  dateLabel: string;
  timestamp: number;
  events: KnowledgeEvent[];
}

class TimelineService {
  /**
   * Builds a structured, filtered timeline.
   */
  public getTimeline(filters?: {
    stockId?: string;
    eventType?: KnowledgeEventType | 'ALL';
    importance?: string | 'ALL';
  }): KnowledgeEvent[] {
    const events = knowledgeService.getEvents();
    let filtered = buildTimeline(events, filters?.stockId, filters?.eventType);

    if (filters?.importance && filters.importance !== 'ALL') {
      filtered = filtered.filter(e => e.importance === filters.importance);
    }

    return filtered;
  }

  /**
   * Groups chronological timeline events into days for elegant visual separation.
   */
  public getGroupedTimeline(filters?: {
    stockId?: string;
    eventType?: KnowledgeEventType | 'ALL';
    importance?: string | 'ALL';
  }): TimelineGroup[] {
    const sortedEvents = this.getTimeline(filters);
    const groupsMap = new Map<string, KnowledgeEvent[]>();

    sortedEvents.forEach(event => {
      const date = new Date(event.timestamp);
      // Format like "Sunday, July 5, 2026" or "July 05, 2026"
      const dateLabel = date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      if (!groupsMap.has(dateLabel)) {
        groupsMap.set(dateLabel, []);
      }
      groupsMap.get(dateLabel)!.push(event);
    });

    const grouped: TimelineGroup[] = [];
    groupsMap.forEach((events, dateLabel) => {
      grouped.push({
        dateLabel,
        // take timestamp of first event as group's reference
        timestamp: events[0].timestamp,
        events
      });
    });

    // sort groups descending
    return grouped.sort((a, b) => b.timestamp - a.timestamp);
  }

  /**
   * Aggregates occurrences of events per type to show visual activity levels.
   */
  public getTimelineAnalytics(): Record<string, number> {
    const events = knowledgeService.getEvents();
    const stats: Record<string, number> = {};

    events.forEach(e => {
      stats[e.eventType] = (stats[e.eventType] || 0) + 1;
    });

    return stats;
  }
}

export const timelineService = new TimelineService();
