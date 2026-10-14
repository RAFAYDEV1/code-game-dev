'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth/context';
import { db } from '@/lib/db/client';
import { Module, Lesson, Quiz, MiniProject } from '@/lib/db/types';
import { soundFX } from '@/lib/audio';
import {
  ArrowLeft,
  Lock,
  Unlock,
  CheckCircle2,
  Clock,
  Zap,
  Swords,
  Layers,
  ArrowRight,
  ShieldAlert,
  Trophy,
} from 'lucide-react';

export default function StudentModuleDetailPage() {
  const { moduleId } = useParams() as { moduleId: string };
  const { user } = useAuth();

  const [module, setModule] = useState<Module | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [project, setProject] = useState<MiniProject | null>(null);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user || !moduleId) return;
      setLoading(true);

      const [mod, modLessons, modQuiz, modProj, unlocked, progressList] = await Promise.all([
        db.getModuleById(moduleId),
        db.getLessonsByModule(moduleId),
        db.getQuizByModuleId(moduleId),
        db.getProjectByModuleId(moduleId),
        db.isModuleUnlockedForStudent(user.id, moduleId),
        db.getStudentLessonProgress(user.id),
      ]);

      setModule(mod);
      setLessons(modLessons);
      setQuiz(modQuiz);
      setProject(modProj);
      setIsUnlocked(unlocked);

      const cMap: Record<string, boolean> = {};
      progressList.forEach((p) => {
        if (p.completed) cMap[p.lesson_id] = true;
      });
      setCompletedMap(cMap);

      setLoading(false);
    };

    load();
  }, [user, moduleId]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-xs text-slate-400">
        Summoning module challenges...
      </div>
    );
  }

  if (!module) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-xs text-rose-500">
        Module not found. <Link href="/student" className="underline">Return to Quest Map</Link>
      </div>
    );
  }

  // If module is locked for this student
  if (!isUnlocked) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-rose-500/30 p-8 shadow-2xl relative overflow-hidden">
          <div className="w-16 h-16 rounded-3xl bg-rose-500/10 border border-rose-500/30 text-rose-500 flex items-center justify-center mx-auto mb-5 shadow-lg">
            <Lock className="w-8 h-8" />
          </div>

          <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-rose-500/10 text-rose-500 border border-rose-500/20">
            Realm Access Locked
          </span>

          <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-4 mb-2">
            {module.title} is Locked
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
            All modules in the Academy are protected by default. Access to this specific module must be granted by the Grandmaster Admin in the Admin Portal.
          </p>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-left text-slate-500 space-y-2 mb-6">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-bold">
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              <span>How to Unlock</span>
            </div>
            <p>
              Complete your currently unlocked modules or ask your instructor to toggle this module to <strong>Unlocked</strong> in the Admin Module Permission Matrix.
            </p>
          </div>

          <Link
            href="/student"
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Quest Map</span>
          </Link>
        </div>
      </div>
    );
  }

  const completedCount = lessons.filter((l) => completedMap[l.id]).length;
  const progressPercent =
    lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
      {/* Back button */}
      <div>
        <Link
          href="/student"
          onClick={() => soundFX.playClick()}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-indigo-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Quest Map</span>
        </Link>
      </div>

      {/* Module Hero Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-purple-950 p-6 sm:p-8 rounded-3xl border border-indigo-500/30 shadow-2xl text-white relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <Unlock className="w-3 h-3" />
                Unlocked Realm
              </span>
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-amber-400" />
                +{module.xp_reward} Total XP
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black">{module.title}</h1>
            <p className="text-slate-300 text-sm mt-1 max-w-xl">{module.description}</p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-2xl border border-indigo-500/30 shrink-0 text-right min-w-[180px]">
            <div className="text-xs font-bold text-indigo-300">Progress Mastery</div>
            <div className="text-2xl font-black mt-0.5">{progressPercent}%</div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-1.5">
              <div
                className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              {completedCount} of {lessons.length} lectures finished
            </div>
          </div>
        </div>
      </div>

      {/* Lessons Breakdown */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-500" />
            <span>Interactive Lectures ({lessons.length})</span>
          </h2>
          <span className="text-xs text-slate-400">Complete each to unlock XP</span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {lessons.map((lesson, idx) => {
            const isCompleted = Boolean(completedMap[lesson.id]);

            return (
              <div
                key={lesson.id}
                className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isCompleted
                    ? 'bg-emerald-500/5 border-emerald-500/30 hover:border-emerald-500'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-500'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 shadow-sm ${
                      isCompleted
                        ? 'bg-emerald-500 text-white'
                        : 'bg-indigo-500/10 text-indigo-500'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <span>#{idx + 1}</span>}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                        {lesson.title}
                      </h3>
                      {isCompleted && (
                        <span className="text-[10px] font-black uppercase text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                          Completed
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {lesson.summary}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-2">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {lesson.duration_mins} mins
                      </span>
                      <span className="flex items-center gap-1 text-amber-500 font-bold">
                        <Zap className="w-3.5 h-3.5 fill-amber-500" />
                        +{lesson.xp_reward} XP
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/student/lessons/${lesson.id}`}
                  onClick={() => soundFX.playClick()}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shrink-0 transition-all ${
                    isCompleted
                      ? 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/25'
                  }`}
                >
                  <span>{isCompleted ? 'Review Lesson' : 'Launch Sandbox Quest'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Module Final Challenges: Boss Quiz & Mini-Project */}
      <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Swords className="w-5 h-5 text-purple-500" />
            <span>Module End Boss Challenges</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Test your understanding in the boss quiz and craft the mini-project to claim maximum XP!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Boss Quiz Battle */}
          {quiz && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-purple-500/30 shadow-md flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-purple-500/10 text-purple-500 px-2.5 py-0.5 rounded-full border border-purple-500/20">
                    Boss Quiz Battle
                  </span>
                  <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 fill-amber-500" />
                    +{quiz.xp_reward} XP
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {quiz.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {quiz.description}
                </p>
                <div className="text-xs text-slate-400 mt-3">
                  {quiz.questions.length} Questions • Pass threshold: {quiz.passing_percentage}%
                </div>
              </div>

              <Link
                href={`/student/quiz/${quiz.id}`}
                onClick={() => soundFX.playClick()}
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-md shadow-purple-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Swords className="w-4 h-4" />
                <span>Enter Boss Quiz Battle</span>
              </Link>
            </div>
          )}

          {/* Mini-Project Challenge */}
          {project && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-emerald-500/30 shadow-md flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-500 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    Mini Project Crucible
                  </span>
                  <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 fill-amber-500" />
                    +{project.xp_reward} XP
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {project.description}
                </p>
                <div className="text-xs text-slate-400 mt-3">
                  {project.requirements.length} Requirements • Live Preview Workbench
                </div>
              </div>

              <Link
                href={`/student/project/${project.id}`}
                onClick={() => soundFX.playClick()}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Trophy className="w-4 h-4" />
                <span>Build & Submit Project</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
