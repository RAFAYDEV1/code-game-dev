'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth/context';
import { db } from '@/lib/db/client';
import { Lesson, Module } from '@/lib/db/types';
import { LiveCodeEditor } from '@/components/editor/LiveCodeEditor';
import { soundFX } from '@/lib/audio';
import { fireConfetti } from '@/components/gamification/ConfettiEffect';
import {
  ArrowLeft,
  CheckCircle2,
  Zap,
  BookOpen,
  Code,
  ArrowRight,
  Sparkles,
  ListChecks,
} from 'lucide-react';

export default function StudentLessonViewerPage() {
  const { lessonId } = useParams() as { lessonId: string };
  const { user, refreshUser } = useAuth();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [module, setModule] = useState<Module | null>(null);
  const [nextLesson, setNextLesson] = useState<Lesson | null>(null);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [justCompleted, setJustCompleted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const load = async () => {
      if (!user || !lessonId) return;
      setLoading(true);

      const les = await db.getLessonById(lessonId);
      if (les) {
        setLesson(les);
        const [mod, allModLessons, progressList] = await Promise.all([
          db.getModuleById(les.module_id),
          db.getLessonsByModule(les.module_id),
          db.getStudentLessonProgress(user.id),
        ]);

        setModule(mod);

        // Check if completed
        const foundProg = progressList.find((p) => p.lesson_id === les.id && p.completed);
        setIsCompleted(Boolean(foundProg));

        // Find next lesson
        const currentIndex = allModLessons.findIndex((l) => l.id === les.id);
        if (currentIndex >= 0 && currentIndex < allModLessons.length - 1) {
          setNextLesson(allModLessons[currentIndex + 1]);
        } else {
          setNextLesson(null);
        }
      }

      setLoading(false);
    };

    load();
  }, [user, lessonId]);

  const handleClaimXp = async () => {
    if (!user || !lesson) return;

    soundFX.playLevelUp();
    fireConfetti();

    await db.completeLesson(user.id, lesson.id, lesson.xp_reward);
    setIsCompleted(true);
    setJustCompleted(true);
    await refreshUser();
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-xs text-slate-400">
        Loading lesson quest...
      </div>
    );
  }

  if (!lesson || !module) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-xs text-rose-500">
        Lesson not found. <Link href="/student" className="underline">Back to Quest Map</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full space-y-6">
      {/* Top Breadcrumb & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <Link
            href={`/student/modules/${module.id}`}
            onClick={() => soundFX.playClick()}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">
              {module.title}
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              {lesson.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 text-xs font-black">
            <Zap className="w-3.5 h-3.5 fill-amber-500" />
            <span>+{lesson.xp_reward} XP</span>
          </div>

          {isCompleted ? (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-black">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Lesson Mastered</span>
            </div>
          ) : (
            <button
              onClick={handleClaimXp}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-md shadow-emerald-600/30 flex items-center gap-1.5 transition-all cursor-pointer animate-pulse-subtle"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Complete & Claim XP</span>
            </button>
          )}

          {nextLesson && (
            <Link
              href={`/student/lessons/${nextLesson.id}`}
              onClick={() => soundFX.playClick()}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/25 flex items-center gap-1.5 transition-all"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Just Completed Flash Banner */}
      {justCompleted && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-500 text-xs font-bold flex items-center justify-between animate-float shadow-lg">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span>🎉 VICTORY! You earned +{lesson.xp_reward} XP and advanced your WebDev mastery!</span>
          </div>
          {nextLesson && (
            <Link
              href={`/student/lessons/${nextLesson.id}`}
              className="underline font-black text-emerald-400"
            >
              Continue to Next Lecture →
            </Link>
          )}
        </div>
      )}

      {/* Split View: Left Theory Guide & Instructions | Right Interactive Code Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Theory Guide */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 max-h-[650px] overflow-y-auto">
            <div className="flex items-center gap-2 text-indigo-500 font-bold text-xs uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Lesson Guide</span>
            </div>

            <section className="rounded-xl bg-indigo-500/5 border border-indigo-500/15 p-4">
              <h2 className="text-xs font-black uppercase tracking-wider text-indigo-500 mb-1">
                What You Will Learn
              </h2>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {lesson.summary}
              </p>
            </section>

            <div className="prose dark:prose-invert prose-xs max-w-none text-slate-700 dark:text-slate-300 leading-relaxed space-y-3 whitespace-pre-wrap font-sans text-xs">
              {lesson.theory_content}
            </div>

            {lesson.tutorial_steps && lesson.tutorial_steps.length > 0 && (
              <section className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-500 mb-3">
                  Guided Tutorial
                </h2>
                <ol className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
                  {lesson.tutorial_steps.map((step, index) => (
                    <li key={`${lesson.id}-tutorial-${index}`} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 font-black text-[10px] flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Practical Quest Instructions Checklist */}
            {lesson.instructions && lesson.instructions.length > 0 && (
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-500 mb-2">
                  <ListChecks className="w-4 h-4" />
                  <span>Sandbox Mission Checklist</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  {lesson.instructions.map((inst, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-amber-500/10 text-amber-500 font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{inst}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right Interactive Code Sandbox */}
        <div className="lg:col-span-7">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span className="font-bold flex items-center gap-1.5">
                <Code className="w-4 h-4 text-emerald-400" />
                Interactive Code Sandbox
              </span>
              <span>Edit HTML, CSS, & JS with live instant render</span>
            </div>

            <LiveCodeEditor
              initialCode={lesson.starter_code}
              onRunSuccess={() => {
                soundFX.playSuccess();
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
