'use client';

import React, { useState, useEffect } from 'react';
import { db } from '@/lib/db/client';
import { Module, Lesson, Quiz, MiniProject } from '@/lib/db/types';
import { soundFX } from '@/lib/audio';
import {
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  Clock,
  Zap,
  Layers,
  CheckCircle,
  HelpCircle,
  Flame,
  Award,
  Code,
  X,
  Save,
} from 'lucide-react';

export default function CurriculumStudioPage() {
  const [modules, setModules] = useState<Module[]>([]);
  const [selectedModuleId, setSelectedModuleId] = useState<string>('');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [project, setProject] = useState<MiniProject | null>(null);
  const [loading, setLoading] = useState(true);

  // Modal State for Lesson Editor
  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<Partial<Lesson> | null>(null);

  // Modal State for Module Editor
  const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
  const [editingModule, setEditingModule] = useState<Partial<Module> | null>(null);

  const loadData = async () => {
    setLoading(true);
    const allModules = await db.getModules();
    setModules(allModules);

    const activeModId = selectedModuleId || allModules[0]?.id || '';
    setSelectedModuleId(activeModId);

    if (activeModId) {
      const [modLessons, modQuiz, modProj] = await Promise.all([
        db.getLessonsByModule(activeModId),
        db.getQuizByModuleId(activeModId),
        db.getProjectByModuleId(activeModId),
      ]);
      setLessons(modLessons);
      setQuiz(modQuiz);
      setProject(modProj);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [selectedModuleId]);

  const handleSelectModule = (id: string) => {
    soundFX.playClick();
    setSelectedModuleId(id);
  };

  // LESSON ACTIONS
  const handleOpenAddLesson = () => {
    soundFX.playClick();
    setEditingLesson({
      id: `lesson-${Date.now()}`,
      module_id: selectedModuleId,
      title: '',
      slug: '',
      order_index: lessons.length + 1,
      xp_reward: 50,
      duration_mins: 20,
      summary: '',
      theory_content: '### New Lesson Guide\n\nWrite conceptual explanations and code blocks here.',
      starter_code: {
        html: '<!-- Starter HTML -->\n<div class="box">\n  <h1>Hello Web!</h1>\n</div>',
        css: 'body { font-family: sans-serif; padding: 20px; }\n.box { color: #6366f1; }',
        js: 'console.log("Lesson initialized");',
      },
      instructions: ['Read the theory above', 'Try modifying the code in the editor'],
      created_at: new Date().toISOString(),
    });
    setIsLessonModalOpen(true);
  };

  const handleOpenEditLesson = (lesson: Lesson) => {
    soundFX.playClick();
    setEditingLesson({ ...lesson });
    setIsLessonModalOpen(true);
  };

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLesson || !editingLesson.title) return;

    soundFX.playSuccess();
    const lessonToSave: Lesson = {
      id: editingLesson.id || `lesson-${Date.now()}`,
      module_id: selectedModuleId,
      title: editingLesson.title,
      slug: editingLesson.slug || editingLesson.title.toLowerCase().replace(/\s+/g, '-'),
      order_index: editingLesson.order_index || lessons.length + 1,
      xp_reward: Number(editingLesson.xp_reward) || 50,
      duration_mins: Number(editingLesson.duration_mins) || 15,
      summary: editingLesson.summary || '',
      theory_content: editingLesson.theory_content || '',
      starter_code: editingLesson.starter_code || { html: '', css: '', js: '' },
      instructions: editingLesson.instructions || [],
      created_at: editingLesson.created_at || new Date().toISOString(),
    };

    await db.saveLesson(lessonToSave);
    setIsLessonModalOpen(false);
    setEditingLesson(null);
    await loadData();
  };

  const handleDeleteLesson = async (lessonId: string) => {
    if (!confirm('Are you sure you want to delete this lesson?')) return;
    soundFX.playError();
    await db.deleteLesson(lessonId);
    await loadData();
  };

  // MODULE ACTIONS
  const handleOpenAddModule = () => {
    soundFX.playClick();
    setEditingModule({
      id: `mod-${Date.now()}`,
      course_id: 'course-fullstack',
      title: '',
      slug: '',
      description: '',
      category: 'js',
      order_index: modules.length + 1,
      xp_reward: 300,
      badge_name: 'Quest Victor',
      badge_icon: 'shield',
      created_at: new Date().toISOString(),
    });
    setIsModuleModalOpen(true);
  };

  const handleSaveModule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingModule || !editingModule.title) return;

    soundFX.playSuccess();
    const modToSave: Module = {
      id: editingModule.id || `mod-${Date.now()}`,
      course_id: 'course-fullstack',
      title: editingModule.title,
      slug: editingModule.slug || editingModule.title.toLowerCase().replace(/\s+/g, '-'),
      description: editingModule.description || '',
      category: editingModule.category || 'js',
      order_index: editingModule.order_index || modules.length + 1,
      xp_reward: Number(editingModule.xp_reward) || 300,
      badge_name: editingModule.badge_name || 'Module Master',
      badge_icon: editingModule.badge_icon || 'award',
      created_at: editingModule.created_at || new Date().toISOString(),
    };

    await db.saveModule(modToSave);
    setIsModuleModalOpen(false);
    setEditingModule(null);
    setSelectedModuleId(modToSave.id);
    await loadData();
  };

  const handleDeleteModule = async (modId: string) => {
    if (!confirm('Are you sure you want to delete this module and its associated lessons?')) return;
    soundFX.playError();
    await db.deleteModule(modId);
    const remaining = modules.filter((m) => m.id !== modId);
    if (remaining.length > 0) {
      setSelectedModuleId(remaining[0].id);
    }
    await loadData();
  };

  const activeModule = modules.find((m) => m.id === selectedModuleId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
      {/* Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-500/10 text-indigo-500 mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Academy Course Architecture</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Curriculum Studio
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Author modules, breakdown lectures, configure quizzes, and design interactive starter sandboxes.
          </p>
        </div>

        <button
          onClick={handleOpenAddModule}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-md shadow-indigo-600/30 hover:from-indigo-500 hover:to-purple-500 transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Module</span>
        </button>
      </div>

      {/* Module Selector Pill Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {modules.map((m) => {
          const isSelected = m.id === selectedModuleId;
          return (
            <button
              key={m.id}
              onClick={() => handleSelectModule(m.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 border ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/25'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{m.title}</span>
            </button>
          );
        })}
      </div>

      {activeModule && (
        <div className="space-y-6">
          {/* Active Module Overview Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                  {activeModule.category.toUpperCase()} Track
                </span>
                <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 fill-amber-500" />
                  {activeModule.xp_reward} XP Reward
                </span>
              </div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                {activeModule.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
                {activeModule.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleOpenAddLesson}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Lesson</span>
              </button>
              <button
                onClick={() => handleDeleteModule(activeModule.id)}
                className="p-2 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 transition-colors"
                title="Delete Module"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Lessons List Breakdown */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-500" />
                <span>Lectures & Interactive Lessons ({lessons.length})</span>
              </h3>
              <span className="text-xs text-slate-400 font-medium">
                Admin can edit, update, or remove lessons
              </span>
            </div>

            {lessons.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs">
                No lessons added to this module yet. Click &quot;Add Lesson&quot; to create one.
              </div>
            ) : (
              <div className="space-y-3">
                {lessons.map((lesson, idx) => (
                  <div
                    key={lesson.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-500 font-black text-xs flex items-center justify-center shrink-0">
                        #{idx + 1}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-900 dark:text-white">
                          {lesson.title}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {lesson.duration_mins} mins
                          </span>
                          <span className="flex items-center gap-1 text-amber-500 font-semibold">
                            <Zap className="w-3 h-3 fill-amber-500" />
                            +{lesson.xp_reward} XP
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        onClick={() => handleOpenEditLesson(lesson)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteLesson(lesson.id)}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 text-xs transition-colors cursor-pointer"
                        title="Delete Lesson"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Module Boss Battle (Quiz) & Mini Project Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Quiz Preview */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-500 bg-purple-500/10 px-2.5 py-0.5 rounded-full">
                  Module End Quiz
                </span>
                <span className="text-xs font-bold text-amber-500">
                  +{quiz?.xp_reward || 150} XP
                </span>
              </div>
              <h4 className="font-black text-slate-900 dark:text-white text-base">
                {quiz?.title || 'Boss Battle Quiz'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {quiz?.description || 'Tests comprehensive knowledge after completing the module lessons.'}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
                <span>{quiz?.questions.length || 0} Challenge Questions</span> •{' '}
                <span>Pass Score: {quiz?.passing_percentage || 70}%</span>
              </div>
            </div>

            {/* Mini Project Preview */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                  Module Mini-Project
                </span>
                <span className="text-xs font-bold text-amber-500">
                  +{project?.xp_reward || 300} XP
                </span>
              </div>
              <h4 className="font-black text-slate-900 dark:text-white text-base">
                {project?.title || 'Hands-on Mini Project'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {project?.description || 'Apply all lesson mechanics to build a real-world working project.'}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
                <span>{project?.requirements.length || 0} Key Requirements</span> •{' '}
                <span>Includes Starter Template</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lesson Editor Modal */}
      {isLessonModalOpen && editingLesson && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                {editingLesson.title ? `Edit: ${editingLesson.title}` : 'Create New Lecture'}
              </h3>
              <button
                onClick={() => setIsLessonModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLesson} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Lesson Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editingLesson.title || ''}
                    onChange={(e) => setEditingLesson({ ...editingLesson, title: e.target.value })}
                    placeholder="e.g. Flexbox Justify & Alignment"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    required
                    min={5}
                    value={editingLesson.duration_mins || 15}
                    onChange={(e) =>
                      setEditingLesson({ ...editingLesson, duration_mins: parseInt(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    XP Reward
                  </label>
                  <input
                    type="number"
                    required
                    min={10}
                    value={editingLesson.xp_reward || 50}
                    onChange={(e) =>
                      setEditingLesson({ ...editingLesson, xp_reward: parseInt(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Lecture Summary
                  </label>
                  <input
                    type="text"
                    value={editingLesson.summary || ''}
                    onChange={(e) => setEditingLesson({ ...editingLesson, summary: e.target.value })}
                    placeholder="Quick 1-sentence synopsis"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Theory & Conceptual Guide (Markdown)
                </label>
                <textarea
                  rows={6}
                  value={editingLesson.theory_content || ''}
                  onChange={(e) =>
                    setEditingLesson({ ...editingLesson, theory_content: e.target.value })
                  }
                  className="w-full font-mono p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Starter Code (HTML)
                </label>
                <textarea
                  rows={3}
                  value={editingLesson.starter_code?.html || ''}
                  onChange={(e) =>
                    setEditingLesson({
                      ...editingLesson,
                      starter_code: {
                        ...(editingLesson.starter_code || { html: '', css: '', js: '' }),
                        html: e.target.value,
                      },
                    })
                  }
                  className="w-full font-mono p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsLessonModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black shadow-md flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Lesson</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Module Editor Modal */}
      {isModuleModalOpen && editingModule && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Add New Curriculum Module
              </h3>
              <button
                onClick={() => setIsModuleModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModule} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Module Title
                </label>
                <input
                  type="text"
                  required
                  value={editingModule.title || ''}
                  onChange={(e) => setEditingModule({ ...editingModule, title: e.target.value })}
                  placeholder="e.g. Module 7: Next.js & Server Components"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Category Track
                  </label>
                  <select
                    value={editingModule.category || 'js'}
                    onChange={(e) =>
                      setEditingModule({
                        ...editingModule,
                        category: e.target.value as Module['category'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  >
                    <option value="html">HTML</option>
                    <option value="css">CSS</option>
                    <option value="js">JavaScript</option>
                    <option value="logic">Logic</option>
                    <option value="react">React</option>
                    <option value="ai">AI</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    XP Reward
                  </label>
                  <input
                    type="number"
                    required
                    min={50}
                    value={editingModule.xp_reward || 350}
                    onChange={(e) =>
                      setEditingModule({ ...editingModule, xp_reward: parseInt(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editingModule.description || ''}
                  onChange={(e) =>
                    setEditingModule({ ...editingModule, description: e.target.value })
                  }
                  placeholder="Overview of skills mastered in this module"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModuleModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black shadow-md flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Create Module</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
