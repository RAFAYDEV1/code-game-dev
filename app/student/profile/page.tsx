'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth/context';
import { db } from '@/lib/db/client';
import { PerformanceStats, StudentBadge } from '@/lib/db/types';
import { AvatarPicker, RenderAvatar } from '@/components/gamification/AvatarPicker';
import { getRankTitle } from '@/components/gamification/XpBar';
import { soundFX } from '@/lib/audio';
import { fireConfetti } from '@/components/gamification/ConfettiEffect';
import {
  Sparkles,
  Award,
  KeyRound,
  Save,
  Check,
  Zap,
  Flame,
  Trophy,
  User,
} from 'lucide-react';

export default function StudentProfilePage() {
  const { user, updateProfile, changePassword } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || 'wizard');
  const [bio, setBio] = useState(user?.bio || '');
  const [github, setGithub] = useState(user?.github || '');
  const [profileMsg, setProfileMsg] = useState<string | null>(null);

  // Password state
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdMsg, setPwdMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Stats & Badges
  const [stats, setStats] = useState<PerformanceStats | null>(null);
  const [badges, setBadges] = useState<StudentBadge[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const [s, b] = await Promise.all([
        db.getStudentPerformance(user.id),
        db.getStudentBadges(user.id),
      ]);
      setStats(s);
      setBadges(b);
    };

    load();
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playSuccess();
    await updateProfile({
      name,
      avatar,
      bio,
      github,
    });
    setProfileMsg('Adventurer profile updated successfully!');
    setTimeout(() => setProfileMsg(null), 3000);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdMsg(null);

    if (newPassword.length < 6) {
      soundFX.playError();
      setPwdMsg({ type: 'error', text: 'Password must be at least 6 characters long.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      soundFX.playError();
      setPwdMsg({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    const res = await changePassword(newPassword);
    if (!res.success) {
      soundFX.playError();
      setPwdMsg({ type: 'error', text: res.error || 'Failed to change password.' });
      return;
    }

    soundFX.playLevelUp();
    fireConfetti();
    setPwdMsg({ type: 'success', text: 'Secret passphrase updated successfully!' });
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPwdMsg(null), 4000);
  };

  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-500/10 text-indigo-500 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Hero Hall & Identity</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Adventurer Profile & Statistics
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Personalize your coder persona and review your academy achievements.
          </p>
        </div>
      </div>

      {/* Hero Stats Card */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl border border-indigo-500/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <RenderAvatar avatarKey={user.avatar} size="xl" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black">{user.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {getRankTitle(user.level)}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{user.email}</p>
              {user.bio && (
                <p className="text-xs text-slate-300 italic mt-2 max-w-md">&ldquo;{user.bio}&rdquo;</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-900/60 p-4 rounded-2xl border border-indigo-500/20 text-xs">
            <div className="text-center">
              <div className="font-black text-xl text-amber-400 flex items-center justify-center gap-1">
                <Zap className="w-4 h-4 fill-amber-400" />
                <span>{user.xp}</span>
              </div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Total XP</div>
            </div>

            <div className="h-8 w-px bg-slate-800" />

            <div className="text-center">
              <div className="font-black text-xl text-indigo-400">Level {user.level}</div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Current Tier</div>
            </div>

            <div className="h-8 w-px bg-slate-800" />

            <div className="text-center">
              <div className="font-black text-xl text-orange-400 flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 fill-orange-400 animate-pulse" />
                <span>{user.streak_days}d</span>
              </div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Streak</div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Left Profile Edit Form | Right Performance Details & Badges */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column: Edit Form */}
        <div className="md:col-span-7 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="text-base font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <User className="w-4 h-4 text-indigo-500" />
              <span>Edit Hero Information</span>
            </h3>

            {profileMsg && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-bold flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>{profileMsg}</span>
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Hero Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-2">
                  Select Guild Avatar
                </label>
                <AvatarPicker selectedAvatar={avatar} onSelect={setAvatar} />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  GitHub Profile
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                    placeholder="github-username"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Adventurer Bio / Mission
                </label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/25 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Profile</span>
                </button>
              </div>
            </form>
          </div>

          {/* Change Password */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="text-base font-black text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-amber-500" />
              <span>Change Password</span>
            </h3>

            {pwdMsg && (
              <div
                className={`mb-4 p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
                  pwdMsg.type === 'success'
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-500'
                    : 'bg-rose-500/10 border border-rose-500/30 text-rose-500'
                }`}
              >
                <span>{pwdMsg.text}</span>
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-md shadow-amber-500/25 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Update Password</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Performance Breakdown & Badges */}
        <div className="md:col-span-5 space-y-6">
          {/* Performance Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-500" />
              <span>Performance Ledger</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-500">Lectures Completed:</span>
                <span className="font-black text-slate-900 dark:text-white">
                  {stats?.completedLessons || 0} / {stats?.totalLessons || 0} ({stats?.completionPercentage || 0}%)
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-500">Boss Quizzes Passed:</span>
                <span className="font-black text-slate-900 dark:text-white">
                  {stats?.quizzesPassed || 0} / {stats?.quizzesAttempted || 0}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-500">Mini-Projects Delivered:</span>
                <span className="font-black text-slate-900 dark:text-white">
                  {stats?.projectsSubmitted || 0}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-500">Average Quiz Accuracy:</span>
                <span className="font-black text-slate-900 dark:text-white">
                  {stats?.averageQuizScore || 0}%
                </span>
              </div>
            </div>
          </div>

          {/* Badges & Achievements */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Earned Guild Badges</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-2xl bg-gradient-to-tr from-amber-500/10 to-orange-500/10 border border-amber-500/30 text-center">
                <div className="text-2xl mb-1">👣</div>
                <div className="text-xs font-black text-slate-900 dark:text-white">First Step</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Enrolled in Academy</div>
              </div>

              <div className="p-3 rounded-2xl bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 text-center">
                <div className="text-2xl mb-1">🛡️</div>
                <div className="text-xs font-black text-slate-900 dark:text-white">HTML Architect</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Mastered Document Tree</div>
              </div>

              <div className="p-3 rounded-2xl bg-gradient-to-tr from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 text-center">
                <div className="text-2xl mb-1">🔥</div>
                <div className="text-xs font-black text-slate-900 dark:text-white">Streak Flame</div>
                <div className="text-[10px] text-slate-400 mt-0.5">5 Consecutive Days</div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center opacity-60">
                <div className="text-2xl mb-1">🤖</div>
                <div className="text-xs font-black text-slate-500">AI Mage</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Defeat Module 6</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
