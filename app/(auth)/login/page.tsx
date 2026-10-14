'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth/context';
import { soundFX } from '@/lib/audio';
import { Gamepad2, Shield, User, Lock, ArrowRight, AlertCircle, Clock } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const res = await login(email, password);
    setIsSubmitting(false);

    if (!res.success) {
      soundFX.playError();
      setError(res.error || 'Failed to authenticate.');
      return;
    }

    soundFX.playSuccess();

    // Check if user is forced to change password
    if (res.mustChangePassword) {
      router.push('/change-password');
      return;
    }

    // Role-based redirect
    if (res.role === 'admin') {
      router.push('/admin');
    } else {
      router.push('/student');
    }
  };

  const handleQuickFill = (presetEmail: string, presetPass: string) => {
    soundFX.playClick();
    setEmail(presetEmail);
    setPassword(presetPass);
    setError(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-2xl relative overflow-hidden">
        {/* Glow decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/30">
            <Gamepad2 className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Enter the Academy
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Log in to continue your Web Development quest
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-rose-600 dark:text-rose-400 text-xs">
            {error.includes('pending') ? (
              <Clock className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            )}
            <div className="leading-relaxed font-medium">{error}</div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="adventurer@codegame.dev"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm text-slate-900 dark:text-white outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Password
              </label>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm text-slate-900 dark:text-white outline-none transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-sm shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Summoning Session...' : 'Authenticate & Enter'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        {/* Demo Fast-Login Presets for Testing */}
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 text-center mb-3">
            Quick Demo Credentials
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleQuickFill('admin@codegame.dev', 'AdminPassword123!')}
              className="p-2.5 rounded-xl border border-indigo-500/30 bg-indigo-500/5 hover:bg-indigo-500/15 text-indigo-400 font-bold flex items-center gap-2 text-left transition-colors"
            >
              <Shield className="w-4 h-4 shrink-0 text-indigo-400" />
              <div>
                <div>Admin (Pre-defined)</div>
                <div className="text-[10px] text-slate-400 font-normal">Change pwd prompt on 1st login</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('student@codegame.dev', 'StudentPassword123!')}
              className="p-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/15 text-emerald-400 font-bold flex items-center gap-2 text-left transition-colors"
            >
              <User className="w-4 h-4 shrink-0 text-emerald-400" />
              <div>
                <div>Approved Student</div>
                <div className="text-[10px] text-slate-400 font-normal">Kai Swiftcode (Active)</div>
              </div>
            </button>
          </div>

          <div className="mt-2 text-center">
            <button
              type="button"
              onClick={() => handleQuickFill('alex.dev@codegame.dev', 'AlexPassword123!')}
              className="text-[11px] text-amber-500 hover:underline font-semibold"
            >
              Test Pending Student (Alex Rivera)
            </button>
          </div>
        </div>

        <div className="text-center mt-6 text-xs text-slate-500 dark:text-slate-400">
          Don&apos;t have an account yet?{' '}
          <Link href="/signup" className="text-indigo-500 dark:text-indigo-400 font-bold hover:underline">
            Request Student Enrollment
          </Link>
        </div>
      </div>
    </div>
  );
}
