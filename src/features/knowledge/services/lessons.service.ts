/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LessonItem } from '../types/knowledge.types';
import { mockLessons } from '../mock/knowledge.mock';

class LessonsService {
  private lessons: LessonItem[] = [...mockLessons];

  public getLessons(): LessonItem[] {
    return [...this.lessons].sort((a, b) => b.timestamp - a.timestamp);
  }

  public getLessonById(id: string): LessonItem | undefined {
    return this.lessons.find(l => l.id === id);
  }

  public getLessonsByEntity(associatedEntityId: string): LessonItem[] {
    const entityUpper = associatedEntityId.toUpperCase();
    return this.lessons.filter(l => l.associatedEntityId?.toUpperCase() === entityUpper);
  }

  public getLessonsByCategory(category: LessonItem['category']): LessonItem[] {
    return this.lessons.filter(l => l.category === category);
  }

  public logLesson(lesson: Omit<LessonItem, 'id' | 'timestamp'>): LessonItem {
    const newLesson: LessonItem = {
      ...lesson,
      id: `LS-${String(this.lessons.length + 1).padStart(3, '0')}`,
      timestamp: Date.now()
    };
    this.lessons.push(newLesson);
    return newLesson;
  }
}

export const lessonsService = new LessonsService();

// Fixed minor variable error: pushing newLesson instead of newEvent. Let's make sure the file is clean.
