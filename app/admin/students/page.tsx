'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { db } from '@/lib/db/client';
import { UserProfile, Module, Lesson, PerformanceStats } from '@/lib/db/types';
import { RenderAvatar } from '@/components/gamification/AvatarPicker';
import { StudentUnlockMatrix } from '@/components/admin/StudentUnlockMatrix';
import { soundFX } from '@/lib/audio';
import { fireConfetti } from '@/components/gamification/ConfettiEffect';
import {
  Users,
  UserCheck,
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Zap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

function AdminStudentsContent() {
  const [students, setStudents] = useState<UserProfile[]>([]);
  const [modules, setModules] = useState<Module[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [statsMap, setStatsMap] = useState<Record<string, PerformanceStats>>({});
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'all'>('approved');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedStudentId, setExpandedStudentId] = useState<string | null>(null);

  const searchParams = useSearchParams();
  const highlightedStudent = searchParams?.get('student');

  const loadData = async () => {
    const [u, m, l] = await Promise.all([
      db.getUsers(),
      db.getModules(),
      db.getLessons(),
    ]);

    const studentList = u.filter((usr) => usr.role === 'student');
    setStudents(studentList);
    setModules(m);
    setLessons(l);

    const sMap: Record<string, PerformanceStats> = {};
    for (const s of studentList) {
      sMap[s.id] = await db.getStudentPerformance(s.id);
    }
    setStatsMap(sMap);

    if (highlightedStudent) {
      setExpandedStudentId(highlightedStudent);
    }

    // Default to pending tab if there are pending invitations
    const pendingCount = studentList.filter((s) => s.status === 'pending').length;
    if (pendingCount > 0 && !highlightedStudent) {
      setActiveTab('pending');
    }
  };

  useEffect(() => {
    loadData();
  }, [highlightedStudent]);

  const handleApprove = async (studentId: string) => {
    soundFX.playLevelUp();
    fireConfetti();
    await db.updateStudentStatus(studentId, 'approved');
    await loadData();
  };

  const handleReject = async (studentId: string) => {
    soundFX.playError();
    await db.updateStudentStatus(studentId, 'rejected');
    await loadData();
  };

  const pendingStudents = students.filter((s) => s.status === 'pending');
  const approvedStudents = students.filter((s) => s.status === 'approved');

  const displayedStudents = students.filter((s) => {
    if (activeTab === 'pending') return s.status === 'pending';
    if (activeTab === 'approved') return s.status === 'approved';
    return true;
  }).filter((s) => {
    const query = searchQuery.toLowerCase();
    return s.name.toLowerCase().includes(query) || s.email.toLowerCase().includes(query);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-500/10 text-indigo-500 mb-2">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Student Management & Access Control</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Student Performance & Lock Matrix
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Accept enrollment scrolls, track completed lectures, and unlock specific modules per student.
          </p>
        </div>
      </div>

      {/* Tabs and Search Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'pending'
                ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Invitations Pending</span>
            {pendingStudents.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-slate-900 text-amber-400 font-extrabold ml-1">
                {pendingStudents.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('approved')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'approved'
                ? 'bg-indigo-600 text-white font-black shadow-sm shadow-indigo-600/30'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Enrolled Students ({approvedStudents.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'all'
                ? 'bg-slate-800 text-white font-black'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>All Profiles ({students.length})</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Student List */}
      <div className="space-y-4">
        {displayedStudents.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
            No students found matching your criteria.
          </div>
        ) : (
          displayedStudents.map((s) => {
            const stat = statsMap[s.id] || {
              completedLessons: 0,
              totalLessons: lessons.length,
              completionPercentage: 0,
              quizzesPassed: 0,
              quizzesAttempted: 0,
              averageQuizScore: 0,
              projectsSubmitted: 0,
              totalXp: s.xp,
              level: s.level,
            };

            const isExpanded = expandedStudentId === s.id;

            return (
              <div
                key={s.id}
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all ${
                  s.status === 'pending'
                    ? 'border-amber-500/40 shadow-md shadow-amber-500/5'
                    : isExpanded
                    ? 'border-indigo-500 shadow-md shadow-indigo-500/10'
                    : 'border-slate-200 dark:border-slate-800 shadow-xs'
                }`}
              >
                {/* Main Card Header */}
                <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Left: Avatar & Info */}
                  <div className="flex items-start gap-4">
                    <RenderAvatar avatarKey={s.avatar} size="lg" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                          {s.name}
                        </h3>
                        <span
                          className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                            s.status === 'approved'
                              ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                              : s.status === 'pending'
                              ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
                              : 'bg-rose-500/10 text-rose-500 border border-rose-500/30'
                          }`}
                        >
                          {s.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 font-medium">{s.email}</div>
                      {s.bio && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 italic mt-1 line-clamp-1">
                          &ldquo;{s.bio}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Middle: Performance Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 text-xs">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Lectures Done</div>
                      <div className="font-black text-slate-800 dark:text-slate-100 mt-0.5">
                        {stat.completedLessons} <span className="text-[10px] text-slate-400 font-normal">/ {stat.totalLessons}</span>
                      </div>
                      <div className="text-[10px] text-indigo-500 font-bold">{stat.completionPercentage}% done</div>
                    </div>

                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Quizzes Passed</div>
                      <div className="font-black text-slate-800 dark:text-slate-100 mt-0.5">
                        {stat.quizzesPassed}
                      </div>
                      <div className="text-[10px] text-slate-400">Avg {stat.averageQuizScore}%</div>
                    </div>

                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Total XP</div>
                      <div className="font-black text-amber-500 flex items-center gap-1 mt-0.5">
                        <Zap className="w-3 h-3 fill-amber-500" />
                        <span>{s.xp}</span>
                      </div>
                      <div className="text-[10px] text-slate-400">Level {s.level}</div>
                    </div>

                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Streak</div>
                      <div className="font-black text-orange-500 mt-0.5">
                        {s.streak_days} Days
                      </div>
                      <div className="text-[10px] text-slate-400">🔥 active</div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    {s.status === 'pending' ? (
                      <>
                        <button
                          onClick={() => handleApprove(s.id)}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/30 flex items-center gap-1.5 transition-all cursor-pointer"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Accept & Authorize</span>
                        </button>
                        <button
                          onClick={() => handleReject(s.id)}
                          className="px-3 py-2 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 font-bold text-xs transition-all cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          soundFX.playClick();
                          setExpandedStudentId(isExpanded ? null : s.id);
                        }}
                        className={`px-3.5 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                          isExpanded
                            ? 'bg-indigo-600 text-white'
                            : 'bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20'
                        }`}
                      >
                        <span>{isExpanded ? 'Hide Permissions' : 'Manage Locks & Progress'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>
                </div>

                {/* Expanded Details: Module Access Matrix & Detailed Completed Lectures */}
                {isExpanded && (
                  <div className="p-5 pt-0 space-y-4 border-t border-slate-100 dark:border-slate-800 mt-2">
                    {/* The Student Unlock Matrix directly unlocks/locks modules for this student! */}
                    <div className="pt-4">
                      <StudentUnlockMatrix
                        studentId={s.id}
                        studentName={s.name}
                        modules={modules}
                        onAccessChanged={loadData}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default function AdminStudentsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-xs text-slate-400">
          Loading student matrix...
        </div>
      }
    >
      <AdminStudentsContent />
    </Suspense>
  );
}
