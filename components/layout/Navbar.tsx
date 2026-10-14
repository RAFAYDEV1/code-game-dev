'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth/context';
import { ThemeToggle } from '../gamification/ThemeToggle';
import { SoundToggle } from '../gamification/SoundToggle';
import { RenderAvatar } from '../gamification/AvatarPicker';
import { XpBar } from '../gamification/XpBar';
import {
  Gamepad2,
  Compass,
  BookOpen,
  LogOut,
  Shield,
  Sparkles,
  UserCheck,
} from 'lucide-react';

export function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link href={user ? (user.role === 'admin' ? '/admin' : '/student') : '/'} className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <div>
            <div className="font-black text-lg tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              DevQuest
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 -mt-1">
              Web Academy
            </div>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {user?.role === 'admin' && (
            <>
              <Link
                href="/admin"
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
                  pathname === '/admin'
                    ? 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>Command Hub</span>
              </Link>
              <Link
                href="/admin/students"
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
                  pathname.startsWith('/admin/students')
                    ? 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Students & Lock Matrix</span>
              </Link>
              <Link
                href="/admin/curriculum"
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
                  pathname.startsWith('/admin/curriculum')
                    ? 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Curriculum Studio</span>
              </Link>
            </>
          )}

          {user?.role === 'student' && (
            <>
              <Link
                href="/student"
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
                  pathname === '/student'
                    ? 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Compass className="w-4 h-4" />
                <span>Quest Map</span>
              </Link>
              <Link
                href="/student/profile"
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
                  pathname.startsWith('/student/profile')
                    ? 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Hero Stats</span>
              </Link>
            </>
          )}
        </nav>

        {/* Right side controls: Sound, Theme, User Stats, Logout */}
        <div className="flex items-center gap-3">
          {user?.role === 'student' && (
            <div className="hidden lg:block">
              <XpBar xp={user.xp} level={user.level} streakDays={user.streak_days} compact={true} />
            </div>
          )}

          <SoundToggle />
          <ThemeToggle />

          {user ? (
            <div className="flex items-center gap-3 pl-2 border-l border-slate-200 dark:border-slate-800">
              <Link
                href={user.role === 'admin' ? '/admin/profile' : '/student/profile'}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <RenderAvatar avatarKey={user.avatar} size="sm" />
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">
                    {user.name}
                  </div>
                  <div className="text-[10px] font-semibold text-indigo-500 dark:text-indigo-400 capitalize">
                    {user.role}
                  </div>
                </div>
              </Link>
              <button
                onClick={logout}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="px-4 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-sm shadow-indigo-500/30 transition-all"
              >
                Enroll Free
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
