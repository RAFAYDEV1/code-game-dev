'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth/context';
import { db } from '@/lib/db/client';
import { MiniProject, Module, StudentProjectSubmission } from '@/lib/db/types';
import { LiveCodeEditor } from '@/components/editor/LiveCodeEditor';
import { soundFX } from '@/lib/audio';
import { fireConfetti } from '@/components/gamification/ConfettiEffect';
import {
  Trophy,
  ArrowLeft,
  CheckCircle2,
  Zap,
  Code,
  ListChecks,
  Send,
} from 'lucide-react';

export default function StudentProjectWorkspacePage() {
  const { projectId } = useParams() as { projectId: string };
  const { user, refreshUser } = useAuth();

  const [project, setProject] = useState<MiniProject | null>(null);
  const [module, setModule] = useState<Module | null>(null);
  const [submissions, setSubmissions] = useState<StudentProjectSubmission[]>([]);
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!projectId || !user) return;
      setLoading(true);

      const p = await db.getProjectById(projectId);
      if (p) {
        setProject(p);
        const [m, subs] = await Promise.all([
          db.getModuleById(p.module_id),
          db.getStudentProjectSubmissions(user.id),
        ]);
        setModule(m);
        const thisProjectSubs = subs.filter((s) => s.project_id === p.id);
        setSubmissions(thisProjectSubs);
        if (thisProjectSubs.length > 0) {
          setIsSubmitted(true);
        }
      }
      setLoading(false);
    };

    load();
  }, [projectId, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !project) return;

    soundFX.playLevelUp();
    fireConfetti();

    await db.submitProject(user.id, project.id, project.starter_code, liveUrl, githubUrl);

    // Award XP
    const newXp = user.xp + project.xp_reward;
    const newLevel = Math.floor(newXp / 300) + 1;
    await db.updateUserProfile(user.id, { xp: newXp, level: newLevel });
    await refreshUser();

    setIsSubmitted(true);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-xs text-slate-400">
        Assembling Project Crucible...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-xs text-rose-500">
        Project not found. <Link href="/student" className="underline">Back to Quest Map</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <Link
            href={module ? `/student/modules/${module.id}` : '/student'}
            onClick={() => soundFX.playClick()}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">
              {module?.title} • Mini Project
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              {project.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 text-xs font-black">
            <Zap className="w-3.5 h-3.5 fill-amber-500" />
            <span>+{project.xp_reward} Project XP</span>
          </div>
          {isSubmitted && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-black">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Project Submitted!</span>
            </div>
          )}
        </div>
      </div>

      {/* Grid: Left Prompt & Submission | Right Live Code Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Requirements & Submission Form */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase tracking-wider">
              <Trophy className="w-4 h-4" />
              <span>Project Specification</span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>

            {/* Checklist */}
            <div className="pt-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                <ListChecks className="w-4 h-4 text-emerald-500" />
                <span>Deliverable Requirements</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                {project.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Submission Form */}
            <form onSubmit={handleSubmit} className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3 text-xs">
              <div className="font-bold text-slate-800 dark:text-slate-200">
                Submit Your Project Proof
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Live Demo URL (Optional)</label>
                <input
                  type="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://my-project.vercel.app"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1">GitHub Repo URL (Optional)</label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/my-name/my-project"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-md shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitted ? 'Resubmit Project' : 'Submit Project & Claim XP'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Live Code Sandbox */}
        <div className="lg:col-span-7 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span className="font-bold flex items-center gap-1.5">
              <Code className="w-4 h-4 text-emerald-400" />
              Project Code Workbench
            </span>
            <span>Test and preview your code live before submitting</span>
          </div>

          <LiveCodeEditor
            initialCode={project.starter_code}
            onRunSuccess={() => {
              soundFX.playSuccess();
            }}
          />
        </div>
      </div>
    </div>
  );
}
