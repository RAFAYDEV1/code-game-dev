'use client';

import React from 'react';
import { soundFX } from '@/lib/audio';

export const AVATAR_MAP: Record<string, { emoji: string; label: string; bg: string }> = {
  wizard: { emoji: '🧙‍♂️', label: 'Code Wizard', bg: 'from-indigo-500 to-purple-600' },
  knight: { emoji: '🛡️', label: 'Byte Knight', bg: 'from-amber-500 to-orange-600' },
  ninja: { emoji: '🥷', label: 'Script Ninja', bg: 'from-emerald-500 to-teal-700' },
  cyber: { emoji: '🤖', label: 'Cyber Tech', bg: 'from-cyan-500 to-blue-600' },
  crown: { emoji: '👑', label: 'Grandmaster', bg: 'from-yellow-400 to-amber-600' },
  spark: { emoji: '✨', label: 'Spark Mage', bg: 'from-pink-500 to-rose-600' },
};

interface AvatarPickerProps {
  selectedAvatar: string;
  onSelect: (avatar: string) => void;
}

export function AvatarPicker({ selectedAvatar, onSelect }: AvatarPickerProps) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
      {Object.entries(AVATAR_MAP).map(([key, item]) => {
        const isSelected = selectedAvatar === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => {
              soundFX.playClick();
              onSelect(key);
            }}
            className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all duration-200 ${
              isSelected
                ? 'border-indigo-500 bg-indigo-500/10 scale-105 shadow-md shadow-indigo-500/20'
                : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
            }`}
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-tr ${item.bg} text-white shadow-sm mb-1.5`}
            >
              {item.emoji}
            </div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 text-center">
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function RenderAvatar({ avatarKey, size = 'md' }: { avatarKey: string; size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  const item = AVATAR_MAP[avatarKey] || AVATAR_MAP.wizard;
  const sizeClasses = {
    sm: 'w-8 h-8 text-base rounded-lg',
    md: 'w-10 h-10 text-xl rounded-xl',
    lg: 'w-14 h-14 text-2xl rounded-2xl',
    xl: 'w-20 h-20 text-4xl rounded-3xl',
  }[size];

  return (
    <div
      className={`${sizeClasses} flex items-center justify-center bg-gradient-to-tr ${item.bg} text-white shadow-md select-none shrink-0`}
      title={item.label}
    >
      {item.emoji}
    </div>
  );
}
