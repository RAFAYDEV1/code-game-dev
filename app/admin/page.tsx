'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { db } from '@/lib/db/client';
import { UserProfile, Module, Lesson, PerformanceStats } from '@/lib/db/types';
import { RenderAvatar } from '@/components/gamification/AvatarPicker';
import {
  Shield,
  Users,
  UserCheck,
  BookOpen,
  Award,
  Clock,
  ArrowRight,
  Zap,
  Database,
  Layers,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [modules, setModules] = useState<Module[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [studentStats, setStudentStats] = useState<Record<string, PerformanceStats>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [u, m, l] = await Promise.all([
        db.getUsers(),
        db.getModules(),
        db.getLessons(),
      ]);
      setUsers(u);
      setModules(m);
      setLessons(l);

      // Fetch performance stats for approved students
      const approved = u.filter((usr) => usr.role === 'student' && usr.status === 'approved');
      const statsMap: Record<string, PerformanceStats> = {};
      for (const s of approved) {
        statsMap[s.id] = await db.getStudentPerformance(s.id);
      }
      setStudentStats(statsMap);

      setLoading(false);
    };

    fetchData();
  }, []);

  const students = users.filter((u) => u.role === 'student');
  const pendingStudents = students.filter((s) => s.status === 'pending');
  const approvedStudents = students.filter((s) => s.status === 'approved');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-900 via-slate-900 to-purple-950 p-6 sm:p-8 rounded-3xl border border-indigo-500/30 shadow-2xl relative overflow-hidden text-white">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>Academy Grandmaster Command</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Admin Command Hub
          </h1>
          <p className="text-slate-300 text-sm mt-1 max-w-xl">
            Monitor student enrollments, grant individual module access, inspect coding progress, and curate web development curriculum.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-3">
          <Link
            href="/admin/students"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
          >
            <UserCheck className="w-4 h-4" />
            <span>Student Approvals & Locks</span>
          </Link>
          <Link
            href="/admin/curriculum"
            className="px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-white font-bold text-xs transition-all flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Curriculum Studio</span>
          </Link>
        </div>
      </div>

      {/* Pending Student Invitations Alert */}
      {pendingStudents.length > 0 && (
        <div className="p-5 rounded-2xl bg-amber-500/10 border-2 border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-slate-800 dark:text-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="font-extrabold text-sm text-amber-600 dark:text-amber-400">
                {pendingStudents.length} Student Invitation{pendingStudents.length > 1 ? 's' : ''} Awaiting Review
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                New applicants are waiting for admin authorization to access course modules.
              </div>
            </div>
          </div>

          <Link
            href="/admin/students"
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all flex items-center justify-center gap-1.5 shrink-0 shadow-sm"
          >
            <span>Review Applications</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Active Students</span>
            <Users className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {approvedStudents.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {students.length} total enrolled applicants
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Curriculum Modules</span>
            <Layers className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {modules.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Across HTML, CSS, JS, Logic, React, AI
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Interactive Lessons</span>
            <BookOpen className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {lessons.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            With live browser code sandboxes
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Database Status</span>
            <Database className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-lg font-black text-emerald-500 flex items-center gap-1.5 mt-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Supabase Ready</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Hybrid local & cloud sync
          </div>
        </div>
      </div>

      {/* Student Performance Leaderboard / Overview */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>Student Performance Tracker</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Real-time lectures completed, quiz pass rate, and XP accumulation per student.
            </p>
          </div>
          <Link
            href="/admin/students"
            className="text-xs font-bold text-indigo-500 hover:text-indigo-400 flex items-center gap-1"
          >
            <span>Manage All Students</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {approvedStudents.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs">
            No approved students yet. Review pending invitations above.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider font-bold">
                  <th className="pb-3 pl-2">Student</th>
                  <th className="pb-3">Lectures Completed</th>
                  <th className="pb-3">Completion %</th>
                  <th className="pb-3">Quizzes Passed</th>
                  <th className="pb-3">Total XP</th>
                  <th className="pb-3 pr-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {approvedStudents.map((s) => {
                  const stat = studentStats[s.id] || {
                    completedLessons: 0,
                    totalLessons: lessons.length,
                    completionPercentage: 0,
                    quizzesPassed: 0,
                    quizzesAttempted: 0,
                  };

                  return (
                    <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="py-3.5 pl-2 flex items-center gap-3">
                        <RenderAvatar avatarKey={s.avatar} size="sm" />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{s.name}</div>
                          <div className="text-[11px] text-slate-400">{s.email}</div>
                        </div>
                      </td>

                      <td className="py-3.5 font-semibold text-slate-700 dark:text-slate-300">
                        {stat.completedLessons} / {stat.totalLessons}
                      </td>

                      <td className="py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                            <div
                              className="bg-indigo-600 h-full rounded-full"
                              style={{ width: `${stat.completionPercentage}%` }}
                            />
                          </div>
                          <span className="font-bold">{stat.completionPercentage}%</span>
                        </div>
                      </td>

                      <td className="py-3.5 font-semibold text-slate-700 dark:text-slate-300">
                        {stat.quizzesPassed} passed
                      </td>

                      <td className="py-3.5">
                        <span className="inline-flex items-center gap-1 font-black text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md">
                          <Zap className="w-3 h-3 fill-amber-500" />
                          {s.xp} XP
                        </span>
                      </td>

                      <td className="py-3.5 pr-2 text-right">
                        <Link
                          href={`/admin/students?student=${s.id}`}
                          className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20 font-bold text-[11px]"
                        >
                          Permissions & Unlocks
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
