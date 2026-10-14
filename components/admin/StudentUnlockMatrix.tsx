'use client';

import React, { useState, useEffect } from 'react';
import { Module } from '@/lib/db/types';
import { db } from '@/lib/db/client';
import { soundFX } from '@/lib/audio';
import { Lock, Unlock } from 'lucide-react';

interface StudentUnlockMatrixProps {
  studentId: string;
  studentName: string;
  modules: Module[];
  onAccessChanged?: () => void;
}

export function StudentUnlockMatrix({
  studentId,
  studentName,
  modules,
  onAccessChanged,
}: StudentUnlockMatrixProps) {
  const [accessMap, setAccessMap] = useState<Record<string, boolean>>({});

  const loadAccess = async () => {
    const records = await db.getStudentModuleAccess(studentId);
    const map: Record<string, boolean> = {};
    records.forEach((r) => {
      map[r.module_id] = r.is_unlocked;
    });
    setAccessMap(map);
  };

  useEffect(() => {
    loadAccess();
  }, [studentId]);

  const handleToggleModule = async (moduleId: string) => {
    const current = Boolean(accessMap[moduleId]);
    const nextState = !current;

    if (nextState) {
      soundFX.playUnlock();
    } else {
      soundFX.playClick();
    }

    setAccessMap((prev) => ({ ...prev, [moduleId]: nextState }));
    await db.setStudentModuleAccess(studentId, moduleId, nextState);
    if (onAccessChanged) onAccessChanged();
  };

  const handleUnlockAll = async () => {
    soundFX.playLevelUp();
    await db.unlockAllModulesForStudent(studentId);
    await loadAccess();
    if (onAccessChanged) onAccessChanged();
  };

  const handleLockAll = async () => {
    soundFX.playClick();
    await db.lockAllModulesForStudent(studentId);
    await loadAccess();
    if (onAccessChanged) onAccessChanged();
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-500">
            Module Permission Matrix
          </div>
          <div className="text-sm font-black text-slate-800 dark:text-slate-100">
            Custom Unlocks for: <span className="text-indigo-400">{studentName}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleUnlockAll}
            className="px-3 py-1 text-xs font-bold rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border border-emerald-500/30 flex items-center gap-1 transition-colors"
          >
            <Unlock className="w-3.5 h-3.5" />
            <span>Unlock All</span>
          </button>
          <button
            onClick={handleLockAll}
            className="px-3 py-1 text-xs font-bold rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 border border-rose-500/30 flex items-center gap-1 transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock All</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {modules.map((mod) => {
          const isUnlocked = Boolean(accessMap[mod.id]);
          return (
            <div
              key={mod.id}
              onClick={() => handleToggleModule(mod.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                isUnlocked
                  ? 'border-emerald-500/40 bg-emerald-500/5 hover:bg-emerald-500/10 text-slate-900 dark:text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 opacity-75 hover:opacity-100'
              }`}
            >
              <div className="flex items-center gap-2.5 pr-2 truncate">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                    isUnlocked
                      ? 'bg-emerald-500/20 text-emerald-500'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {isUnlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                </div>
                <div className="truncate">
                  <div className="text-xs font-bold truncate">{mod.title}</div>
                  <div className="text-[10px] text-slate-400 capitalize">{mod.category} • {mod.xp_reward} XP</div>
                </div>
              </div>

              <span
                className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                  isUnlocked
                    ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-500 border border-slate-300 dark:border-slate-700'
                }`}
              >
                {isUnlocked ? 'Unlocked' : 'Locked'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
