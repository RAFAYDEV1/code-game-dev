'use client';

import React from 'react';
import { Flame, Zap, Award } from 'lucide-react';

interface XpBarProps {
  xp: number;
  level: number;
  streakDays: number;
  compact?: boolean;
}

export function getRankTitle(level: number): string {
  if (level < 3) return 'Novice Explorer';
  if (level < 6) return 'Apprentice Coder';
  if (level < 10) return 'DOM Sorcerer';
  if (level < 15) return 'Fullstack Knight';
  if (level < 25) return 'Grandmaster Architect';
  return 'Legendary Cyber-Mage';
}

export function XpBar({ xp, level, streakDays, compact = false }: XpBarProps) {
  // 300 XP per level
  const currentLevelBaseXp = (level - 1) * 300;
  const xpInCurrentLevel = Math.max(0, xp - currentLevelBaseXp);
  const progressPercent = Math.min(100, Math.round((xpInCurrentLevel / 300) * 100));

  if (compact) {
    return (
      <div className="flex items-center gap-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-1 text-xs font-black text-amber-500">
          <Zap className="w-3.5 h-3.5 fill-amber-500" />
          <span>{xp} XP</span>
        </div>
        <div className="h-3 w-px bg-slate-200 dark:bg-slate-700" />
        <div className="flex items-center gap-1 text-xs font-bold text-indigo-500">
          <Award className="w-3.5 h-3.5" />
          <span>LVL {level}</span>
        </div>
        <div className="h-3 w-px bg-slate-200 dark:bg-slate-700" />
        <div className="flex items-center gap-1 text-xs font-bold text-orange-500" title={`${streakDays} Day Coding Streak!`}>
          <Flame className="w-3.5 h-3.5 fill-orange-500 animate-pulse-subtle" />
          <span>{streakDays}d</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 rounded-2xl border border-indigo-500/30 shadow-xl relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute -top-12 -right-12 w-36 h-36 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/30 border border-indigo-400/40 flex items-center justify-center font-black text-lg text-indigo-300 shadow-inner">
            L{level}
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-indigo-300 font-bold flex items-center gap-1.5">
              <span>{getRankTitle(level)}</span>
            </div>
            <div className="text-xl font-extrabold flex items-center gap-2 text-white">
              <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span>{xp} <span className="text-sm text-slate-400 font-normal">total XP</span></span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 px-3.5 py-1.5 rounded-xl text-orange-400 font-bold text-sm">
            <Flame className="w-4 h-4 fill-orange-500 animate-bounce" />
            <span>{streakDays} Day Streak</span>
          </div>
        </div>
      </div>

      {/* Progress Bar to next level */}
      <div className="relative z-10">
        <div className="flex justify-between text-xs text-slate-400 mb-1.5 font-medium">
          <span>Level {level} Progress</span>
          <span>{xpInCurrentLevel} / 300 XP to Level {level + 1}</span>
        </div>
        <div className="w-full bg-slate-800/80 rounded-full h-3.5 p-0.5 border border-slate-700/60 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400 transition-all duration-700 relative"
            style={{ width: `${Math.max(4, progressPercent)}%` }}
          >
            <div className="absolute top-0 right-0 bottom-0 w-2 bg-white/60 rounded-full blur-[1px] animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
