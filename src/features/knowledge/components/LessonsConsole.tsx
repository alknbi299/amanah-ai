/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useKnowledgeStore } from '../store/knowledge.store';
import { LessonItem } from '../types/knowledge.types';
import { AlertCircle, BookOpen, Filter, Lightbulb, ShieldAlert, Sparkles } from 'lucide-react';

export function LessonsConsole() {
  const { lessons, addLesson } = useKnowledgeStore();
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | LessonItem['category']>('ALL');
  
  // Modal State for custom lesson logging
  const [showLogModal, setShowLogModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<LessonItem['category']>('Prudence');
  const [newEntity, setNewEntity] = useState('');
  const [newLessonsLearned, setNewLessonsLearned] = useState('');
  const [newRecommendation, setNewRecommendation] = useState('');

  const filteredLessons = selectedCategory === 'ALL'
    ? lessons
    : lessons.filter(l => l.category === selectedCategory);

  const categories: Array<'ALL' | LessonItem['category']> = [
    'ALL',
    'Prudence',
    'Timing',
    'Diversification',
    'Compliance',
    'Analysis'
  ];

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    addLesson({
      title: newTitle,
      description: newDesc,
      category: newCategory,
      associatedEntityId: newEntity.toUpperCase() || undefined,
      lessonsLearned: newLessonsLearned.split('\n').filter(line => line.trim() !== ''),
      recommendationToAvoid: newRecommendation || 'None listed.'
    });

    // Reset
    setNewTitle('');
    setNewDesc('');
    setNewCategory('Prudence');
    setNewEntity('');
    setNewLessonsLearned('');
    setNewRecommendation('');
    setShowLogModal(false);
  };

  const getCategoryStyles = (cat: LessonItem['category']) => {
    switch (cat) {
      case 'Prudence':
        return 'bg-emerald-950/30 text-emerald-400 border-emerald-900/50';
      case 'Timing':
        return 'bg-amber-950/30 text-amber-400 border-amber-900/50';
      case 'Diversification':
        return 'bg-indigo-950/30 text-indigo-400 border-indigo-900/50';
      case 'Compliance':
        return 'bg-purple-950/30 text-purple-400 border-purple-900/50';
      case 'Analysis':
        return 'bg-blue-950/30 text-blue-400 border-blue-900/50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-extrabold font-mono text-zinc-100 uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            Strategic & Ethical Lessons Console
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Fiduciary audit logs designed to feed future AI systems and avoid repetitive allocation errors.
          </p>
        </div>
        <button
          onClick={() => setShowLogModal(true)}
          className="text-xs bg-emerald-900 hover:bg-emerald-850 border border-emerald-800 text-emerald-300 font-bold font-mono uppercase px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Log Retrospective Lesson</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-1.5 bg-zinc-950/80 p-1 border border-zinc-900 rounded-lg max-w-max">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`text-[10px] font-bold font-mono uppercase px-3 py-1.5 rounded-md transition-all ${
              selectedCategory === cat
                ? 'bg-zinc-900 text-zinc-100 border border-zinc-800'
                : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLessons.map(lesson => (
          <div 
            key={lesson.id}
            className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-4 flex flex-col justify-between hover:border-zinc-800/80 transition-all duration-300 group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${getCategoryStyles(lesson.category)}`}>
                  {lesson.category}
                </span>
                <span className="text-[9px] font-mono text-zinc-500 font-bold">
                  {lesson.id}
                </span>
              </div>

              <div>
                <h3 className="text-xs font-bold text-zinc-100 group-hover:text-zinc-50 transition-colors">
                  {lesson.title}
                </h3>
                {lesson.associatedEntityId && (
                  <span className="inline-block mt-1 text-[10px] font-mono font-bold bg-zinc-900 border border-zinc-850 text-zinc-300 px-1.5 py-0.5 rounded">
                    Asset: {lesson.associatedEntityId}
                  </span>
                )}
              </div>

              <p className="text-[11px] text-zinc-400 leading-relaxed">
                {lesson.description}
              </p>

              {lesson.lessonsLearned && lesson.lessonsLearned.length > 0 && (
                <div className="space-y-1 pt-1 border-t border-zinc-900">
                  <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Lessons Identified:</span>
                  <ul className="list-disc pl-3 text-[10px] text-zinc-300 space-y-1">
                    {lesson.lessonsLearned.map((item, idx) => (
                      <li key={idx} className="leading-snug">{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Fiduciary Alert (Warning to avoid) */}
            <div className="mt-4 pt-3 border-t border-zinc-900/60 bg-red-950/10 border-l-2 border-l-amber-600/60 p-2 rounded">
              <span className="text-[9px] font-bold text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1 mb-1">
                <ShieldAlert className="w-3 h-3" />
                Fiduciary Avoidance Guardrail:
              </span>
              <p className="text-[10px] text-zinc-400 leading-snug">
                {lesson.recommendationToAvoid}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Log Modal */}
      {showLogModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
              <h3 className="text-sm font-extrabold font-mono text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-emerald-400" />
                Log Retrospective Lesson
              </h3>
              <button 
                onClick={() => setShowLogModal(false)}
                className="text-xs text-zinc-500 hover:text-zinc-300 font-bold font-mono"
              >
                CLOSE
              </button>
            </div>

            <form onSubmit={handleCreateLesson} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Lesson Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    placeholder="e.g. Concentrated Cocoa Margin Stress"
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Associated Asset Ticker (Optional)</label>
                  <input
                    type="text"
                    value={newEntity}
                    onChange={e => setNewEntity(e.target.value)}
                    placeholder="e.g. NESTLE"
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Category</label>
                  <select
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value as LessonItem['category'])}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-2 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                  >
                    <option value="Prudence">Prudence</option>
                    <option value="Timing">Timing</option>
                    <option value="Diversification">Diversification</option>
                    <option value="Compliance">Compliance</option>
                    <option value="Analysis">Analysis</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Description / Summary</label>
                <textarea
                  required
                  rows={2}
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  placeholder="Summarize the audit outcome and context..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Specific Lessons (One per line)</label>
                <textarea
                  rows={2}
                  value={newLessonsLearned}
                  onChange={e => setNewLessonsLearned(e.target.value)}
                  placeholder="Bullet 1&#10;Bullet 2&#10;Bullet 3..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Fiduciary Recommendation (What to Avoid)</label>
                <input
                  type="text"
                  value={newRecommendation}
                  onChange={e => setNewRecommendation(e.target.value)}
                  placeholder="Never hold consumer staples if commodity margins contract..."
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 rounded-lg focus:outline-none focus:border-zinc-700"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-900 hover:bg-emerald-850 text-emerald-100 font-bold font-mono text-xs uppercase py-2.5 rounded-lg transition-colors border border-emerald-800"
              >
                Commit Lesson to Memory
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
