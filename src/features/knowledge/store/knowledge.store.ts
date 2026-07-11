/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { 
  KnowledgeEvent, 
  KnowledgeRelationship, 
  ConvictionHistoryPoint, 
  ThesisHistoryVersion, 
  LessonItem,
  KnowledgeEventType,
  EventImportance
} from '../types/knowledge.types';

import { knowledgeService } from '../services/knowledge.service';
import { memoryService } from '../services/memory.service';
import { relationshipService } from '../services/relationship.service';
import { lessonsService } from '../services/lessons.service';
import { historyService } from '../services/history.service';

interface KnowledgeState {
  events: KnowledgeEvent[];
  relationships: KnowledgeRelationship[];
  lessons: LessonItem[];
  selectedStockId: string; // 'ALL' or ticker e.g. "DANGCEM"
  selectedEventId: string | null;
  searchQuery: string;
  filterEventType: KnowledgeEventType | 'ALL';
  filterImportance: EventImportance | 'ALL';
  
  // Actions
  setSelectedStockId: (stockId: string) => void;
  setSelectedEventId: (eventId: string | null) => void;
  setSearchQuery: (query: string) => void;
  setFilterEventType: (type: KnowledgeEventType | 'ALL') => void;
  setFilterImportance: (importance: EventImportance | 'ALL') => void;
  resetFilters: () => void;

  // Add data reactively
  addKnowledgeEvent: (event: Omit<KnowledgeEvent, 'id' | 'timestamp'>) => KnowledgeEvent;
  addRelationship: (sourceId: string, targetId: string, type: any, description: string) => void;
  addLesson: (lesson: Omit<LessonItem, 'id' | 'timestamp'>) => LessonItem;

  // Analytical Getters
  getFilteredTimeline: () => KnowledgeEvent[];
  getStockConvictionHistory: (stockId: string) => ConvictionHistoryPoint[];
  getStockThesisHistory: (stockId: string) => ThesisHistoryVersion[];
}

export const useKnowledgeStore = create<KnowledgeState>((set, get) => ({
  events: knowledgeService.getEvents(),
  relationships: relationshipService.getRelationships(),
  lessons: lessonsService.getLessons(),
  selectedStockId: 'ALL',
  selectedEventId: null,
  searchQuery: '',
  filterEventType: 'ALL',
  filterImportance: 'ALL',

  setSelectedStockId: (stockId) => set({ selectedStockId: stockId }),
  setSelectedEventId: (eventId) => set({ selectedEventId: eventId }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilterEventType: (type) => set({ filterEventType: type }),
  setFilterImportance: (importance) => set({ filterImportance: importance }),
  
  resetFilters: () => set({ 
    selectedStockId: 'ALL',
    searchQuery: '', 
    filterEventType: 'ALL', 
    filterImportance: 'ALL' 
  }),

  addKnowledgeEvent: (event) => {
    const newEvent = knowledgeService.logEvent(event);
    set({ events: knowledgeService.getEvents() });
    return newEvent;
  },

  addRelationship: (sourceId, targetId, type, description) => {
    relationshipService.createRelationship(sourceId, targetId, type, description);
    set({ relationships: [...relationshipService.getRelationships()] });
  },

  addLesson: (lesson) => {
    const newLesson = lessonsService.logLesson(lesson);
    set({ lessons: lessonsService.getLessons() });
    return newLesson;
  },

  getFilteredTimeline: () => {
    const { events, searchQuery, selectedStockId, filterEventType, filterImportance } = get();
    let result = [...events];

    // Filter by selected Stock ID / Tag
    if (selectedStockId !== 'ALL') {
      const s = selectedStockId.toUpperCase();
      result = result.filter(e => 
        e.entityId.toUpperCase() === s || 
        e.tags.some(tag => tag.toUpperCase() === s)
      );
    }

    // Filter by Event Type
    if (filterEventType !== 'ALL') {
      result = result.filter(e => e.eventType === filterEventType);
    }

    // Filter by Importance
    if (filterImportance !== 'ALL') {
      result = result.filter(e => e.importance === filterImportance);
    }

    // Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(e => 
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.details.toLowerCase().includes(q) ||
        e.entityId.toLowerCase().includes(q) ||
        e.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    return result;
  },

  getStockConvictionHistory: (stockId) => {
    return historyService.getConvictionHistory(stockId);
  },

  getStockThesisHistory: (stockId) => {
    return historyService.getThesisHistory(stockId);
  }
}));
