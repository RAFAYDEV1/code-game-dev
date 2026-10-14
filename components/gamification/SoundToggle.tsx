'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundFX } from '@/lib/audio';

export function SoundToggle() {
  const [enabled, setEnabled] = useState(() => soundFX.isEnabled());

  const handleToggle = () => {
    const newState = soundFX.toggleSound();
    setEnabled(newState);
  };

  return (
    <button
      onClick={handleToggle}
      className="p-2 rounded-xl transition-all duration-200 border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-sm"
      title={enabled ? 'Mute Game Sounds' : 'Enable Game Sounds'}
      aria-label="Toggle Sound Effects"
    >
      {enabled ? (
        <Volume2 className="w-5 h-5 text-indigo-500 animate-pulse-subtle" />
      ) : (
        <VolumeX className="w-5 h-5 text-slate-400" />
      )}
    </button>
  );
}
