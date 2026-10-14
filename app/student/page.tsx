'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth/context';
import { db } from '@/lib/db/client';
import { Module, Lesson, PerformanceStats } from '@/lib/db/types';
import { XpBar, getRankTitle } from '@/components/gamification/XpBar';
import { soundFX } from '@/lib/audio';
import {
  Compass,
  Lock,
  CheckCircle2,
  Swords,
  Zap,
  BookOpen,
  ArrowRight,
  Sparkles,
  Trophy,
  Loader2,
} from 'lucide-react';

export default function StudentQuestMapPage() {
  const { user, isLoading } = useAuth();
  const [modules, setModules] = useState<Module[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [unlockedMap, setUnlockedMap] = useState<Record<string, boolean>>({});
  const [completedLessonsMap, setCompletedLessonsMap] = useState<Record<string, boolean>>({});
  const [stats, setStats] = useState<PerformanceStats | null>(null);

  const loadData = async () => {
    if (!user) return;

    const [allModules, allLessons, accessList, progressList, studentPerf] = await Promise.all([
      db.getModules(),
      db.getLessons(),
      db.getStudentModuleAccess(user.id),
      db.getStudentLessonProgress(user.id),
      db.getStudentPerformance(user.id),
    ]);

    setModules(allModules);
    setLessons(allLessons);
    setStats(studentPerf);

    const access: Record<string, boolean> = {};
    accessList.forEach((a) => {
      access[a.module_id] = a.is_unlocked;
    });
    setUnlockedMap(access);

    const prog: Record<string, boolean> = {};
    progressList.forEach((p) => {
      if (p.completed) prog[p.lesson_id] = true;
    });
    setCompletedLessonsMap(prog);
  };

  useEffect(() => {
    loadData();
  }, [user]);

  if (isLoading || !user) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center gap-3 text-slate-500">
        <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
        <span className="text-xs font-bold uppercase tracking-wider">Loading your quest map...</span>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
      {/* Player Top HUD */}
      <div className="space-y-4">
        <XpBar xp={user.xp} level={user.level} streakDays={user.streak_days} />

        {/* Quick Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Lectures Done</div>
              <div className="text-lg font-black text-slate-900 dark:text-white">
                {stats?.completedLessons || 0}{' '}
                <span className="text-xs text-slate-400 font-normal">/ {stats?.totalLessons || 0}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
              <Swords className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Boss Quizzes</div>
              <div className="text-lg font-black text-slate-900 dark:text-white">
                {stats?.quizzesPassed || 0} Passed
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Mini Projects</div>
              <div className="text-lg font-black text-slate-900 dark:text-white">
                {stats?.projectsSubmitted || 0} Built
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Hero Rank</div>
              <div className="text-xs font-black text-slate-900 dark:text-white truncate">
                {getRankTitle(user.level)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quest Map Roadmap Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-500/10 text-indigo-500 mb-1.5">
            <Compass className="w-3.5 h-3.5" />
            <span>Learning Roadmap</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            The WebDev Quest Matrix
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Conquer lessons, defeat module boss quizzes, and construct real mini-projects.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-slate-500">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Unlocked</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
            <span>Locked by Admin</span>
          </div>
        </div>
      </div>

      {/* Quest Nodes List (Duolingo / RPG style path) */}
      <div className="space-y-6 relative">
        {modules.map((mod, index) => {
          const isUnlocked = Boolean(unlockedMap[mod.id]);
          const modLessons = lessons.filter((l) => l.module_id === mod.id);
          const completedCount = modLessons.filter((l) => completedLessonsMap[l.id]).length;
          const isModuleFullyComplete =
            modLessons.length > 0 && completedCount === modLessons.length;

          return (
            <div key={mod.id} className="relative">
              {/* Connecting Quest line */}
              {index < modules.length - 1 && (
                <div
                  className={`absolute left-8 top-20 bottom--6 w-1 -z-0 hidden md:block ${
                    isUnlocked ? 'bg-indigo-500/30' : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                  style={{ height: 'calc(100% + 24px)' }}
                />
              )}

              <div
                className={`p-6 rounded-3xl border transition-all duration-300 relative z-10 ${
                  isUnlocked
                    ? isModuleFullyComplete
                      ? 'bg-gradient-to-r from-emerald-500/10 via-white dark:via-slate-900 to-white dark:to-slate-900 border-emerald-500/40 shadow-lg shadow-emerald-500/5'
                      : 'bg-white dark:bg-slate-900 border-indigo-500/40 shadow-xl shadow-indigo-500/5 hover:border-indigo-500'
                    : 'bg-slate-100/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80 opacity-75'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  {/* Left: Node Icon & Info */}
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shrink-0 shadow-md ${
                        isUnlocked
                          ? isModuleFullyComplete
                            ? 'bg-emerald-500 text-white shadow-emerald-500/30'
                            : 'bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-indigo-500/30'
                          : 'bg-slate-300 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isUnlocked ? (
                        isModuleFullyComplete ? (
                          <CheckCircle2 className="w-8 h-8" />
                        ) : (
                          <span>M{index + 1}</span>
                        )
                      ) : (
                        <Lock className="w-6 h-6 text-slate-400" />
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                            isUnlocked
                              ? 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                          }`}
                        >
                          {mod.category.toUpperCase()} Path
                        </span>

                        <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5 fill-amber-500" />
                          +{mod.xp_reward} XP
                        </span>

                        {!isUnlocked && (
                          <span className="text-[10px] font-black uppercase tracking-wider text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20 flex items-center gap-1">
                            <Lock className="w-3 h-3" />
                            Locked by Admin
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-black text-slate-900 dark:text-white">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl">
                        {mod.description}
                      </p>

                      {/* Mini features breakdown */}
                      <div className="flex items-center gap-4 text-xs text-slate-400 pt-1">
                        <span>{modLessons.length} Lectures</span>
                        <span>•</span>
                        <span>Boss Quiz Battle</span>
                        <span>•</span>
                        <span>Mini Project</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Progress & Action */}
                  <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-3 shrink-0">
                    {isUnlocked ? (
                      <>
                        <div className="text-right w-full sm:w-auto">
                          <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            {completedCount} / {modLessons.length} Completed
                          </div>
                          <div className="w-32 bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden mt-1 ml-auto">
                            <div
                              className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${
                                  modLessons.length > 0
                                    ? Math.round((completedCount / modLessons.length) * 100)
                                    : 0
                                }%`,
                              }}
                            />
                          </div>
                        </div>

                        <Link
                          href={`/student/modules/${mod.id}`}
                          onClick={() => soundFX.playClick()}
                          className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-black text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                            isModuleFullyComplete
                              ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/25'
                              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/25'
                          }`}
                        >
                          <span>{isModuleFullyComplete ? 'Review Mastered Realm' : 'Enter Realm & Quests'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </>
                    ) : (
                      <div className="p-3 rounded-xl bg-slate-200/60 dark:bg-slate-800/60 border border-slate-300 dark:border-slate-700/60 text-slate-500 text-xs text-left md:text-right max-w-xs">
                        <div className="font-bold flex items-center gap-1.5 md:justify-end text-slate-600 dark:text-slate-400">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Realm Locked</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Admin permission required to unlock this module for your account.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
