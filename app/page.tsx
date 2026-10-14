'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth/context';
import { soundFX } from '@/lib/audio';
import {
  Gamepad2,
  Sparkles,
  Shield,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export default function LandingHomePage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24 border-b border-slate-200 dark:border-slate-800">
        {/* Ambient atmospheric glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-500/20 text-indigo-500 dark:text-indigo-400 shadow-sm animate-pulse-subtle">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Gamified Web Development Academy</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-none">
            Level Up From <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Zero to Fullstack
            </span>{' '}
            Wizard
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Master HTML, modern CSS, JavaScript logic building, React architecture, and AI-accelerated workflows through an epic RPG quest system with live interactive code sandboxes and boss battles.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {user ? (
              <Link
                href={user.role === 'admin' ? '/admin' : '/student'}
                onClick={() => soundFX.playLevelUp()}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-black text-sm shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Enter Your Command Hub</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <>
                <Link
                  href="/signup"
                  onClick={() => soundFX.playClick()}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-black text-sm shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <Gamepad2 className="w-5 h-5" />
                  <span>Start Student Quest (Enroll Free)</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/login"
                  onClick={() => soundFX.playClick()}
                  className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 hover:border-indigo-500 text-slate-800 dark:text-white font-black text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Shield className="w-4 h-4 text-indigo-500" />
                  <span>Instructor / Admin Portal</span>
                </Link>
              </>
            )}
          </div>

          {/* Quick Pillars */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 dark:text-slate-400 font-semibold">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Live In-Browser Code Sandboxes
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-500" />
              Per-Student Module Lock Matrix
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-purple-500" />
              Boss Quizzes & Mini Projects
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-amber-500" />
              Supabase Postgres Powered
            </span>
          </div>
        </div>
      </section>

      {/* Curriculum Quest Trail Preview */}
      <section className="py-16 bg-slate-100/50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-indigo-500">
              Structured Roadmap
            </span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
              The 6 Realms of Mastery
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
              Every realm breaks down into bite-sized lectures, interactive sandboxes, boss battle quizzes, and capstone mini-projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* HTML */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-indigo-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center font-black text-xl">
                🛡️
              </div>
              <div className="text-[10px] font-black uppercase text-orange-500">Module 1</div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                HTML5 & Semantic Web
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Document skeleton, headings, accessible forms, audio-visual elements, and SEO fundamentals.
              </p>
              <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <span>2 Lectures + Quiz</span>
                <span className="font-bold text-amber-500">+350 XP</span>
              </div>
            </div>

            {/* CSS */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-indigo-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-500 flex items-center justify-center font-black text-xl">
                🎨
              </div>
              <div className="text-[10px] font-black uppercase text-sky-500">Module 2</div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Modern CSS3 & Flexbox
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Box model mastery, fluid 1D Flexbox, Grid systems, animations, and responsive breakpoints.
              </p>
              <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <span>2 Lectures + Quiz</span>
                <span className="font-bold text-amber-500">+450 XP</span>
              </div>
            </div>

            {/* JS Logic */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-indigo-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 text-yellow-500 flex items-center justify-center font-black text-xl">
                ⚙️
              </div>
              <div className="text-[10px] font-black uppercase text-yellow-500">Module 3</div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                JavaScript & Logic Building
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Variables, truthiness, conditional branching, algorithmic loops, arrays, and problem-solving puzzles.
              </p>
              <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <span>2 Lectures + Quiz</span>
                <span className="font-bold text-amber-500">+550 XP</span>
              </div>
            </div>

            {/* DOM & Async */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-indigo-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-black text-xl">
                ⚡
              </div>
              <div className="text-[10px] font-black uppercase text-indigo-500">Module 4</div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Advanced DOM & Async APIs
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Dynamic DOM mutation, event delegation, Promises, async/await, and live public API integration.
              </p>
              <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <span>1 Lecture + Quiz</span>
                <span className="font-bold text-amber-500">+600 XP</span>
              </div>
            </div>

            {/* React */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-indigo-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center font-black text-xl">
                ⚛️
              </div>
              <div className="text-[10px] font-black uppercase text-cyan-500">Module 5</div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                React.js Architecture
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Declarative UI, component hierarchies, props flow, useState reactivity, and custom hooks.
              </p>
              <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <span>1 Lecture + Quiz</span>
                <span className="font-bold text-amber-500">+750 XP</span>
              </div>
            </div>

            {/* AI */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-indigo-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center font-black text-xl">
                🤖
              </div>
              <div className="text-[10px] font-black uppercase text-purple-500">Module 6</div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                AI-Assisted Engineering
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Prompt engineering for code, using AI coding agents safely, architectural refactoring, and AI copilots.
              </p>
              <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <span>1 Lecture + Quiz</span>
                <span className="font-bold text-amber-500">+900 XP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admin vs Student Feature Matrix */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Student Experience */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-black text-xl">
              🎮
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              The Student Quest Experience
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Gamified quest roadmap with visual node progression</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Live in-browser code editor with HTML, CSS, JS preview</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Boss battle quizzes with heart health bars & XP rewards</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Custom hero avatars, streaks 🔥, badges, and levels</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/signup"
                className="text-xs font-bold text-indigo-500 hover:underline flex items-center gap-1"
              >
                <span>Request Student Admission</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Admin Command Hub */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-black text-xl">
              👑
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              The Grandmaster Admin Portal
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Role-based auth with first-login password enforcement</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Student invitation queue: Accept/Reject applicants</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Granular module lock matrix: Unlock specific modules per student</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Full CRUD Curriculum Studio for lessons, quizzes, & projects</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/login"
                className="text-xs font-bold text-amber-500 hover:underline flex items-center gap-1"
              >
                <span>Enter Admin Citadel</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400 space-y-2">
        <div>
          DevQuest Academy • Powered by Next.js, Supabase & Web Audio Synthesizer
        </div>
        <div className="text-[11px] text-slate-500">
          Default Admin Login: <code className="text-indigo-400">admin@codegame.dev</code> | Password: <code className="text-indigo-400">AdminPassword123!</code>
        </div>
      </footer>
    </div>
  );
}
