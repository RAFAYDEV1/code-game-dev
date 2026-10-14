'use client';

import React, { useState } from 'react';
import { isSupabaseConfigured } from '@/lib/db/supabase';
import { db } from '@/lib/db/client';
import { soundFX } from '@/lib/audio';
import {
  Database,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  RefreshCw,
  ExternalLink,
  Shield,
} from 'lucide-react';

export default function SupabaseSetupPage() {
  const isConfigured = isSupabaseConfigured();
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [copiedSeed, setCopiedSeed] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const schemaSql = `-- DevQuest Academy - Supabase Schema
-- Run this in your Supabase SQL Editor:

create extension if not exists "uuid-ossp";

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text not null,
  role text not null check (role in ('admin', 'student')) default 'student',
  avatar text not null default 'wizard',
  bio text default '',
  github text default '',
  status text not null check (status in ('pending', 'approved', 'rejected')) default 'pending',
  must_change_password boolean not null default false,
  xp integer not null default 0,
  level integer not null default 1,
  streak_days integer not null default 0,
  last_active timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Allow users to read profiles" on public.profiles;
drop policy if exists "Allow profile insert during signup" on public.profiles;
drop policy if exists "Allow profile updates" on public.profiles;
drop policy if exists "Read own profile or admin profiles" on public.profiles;
drop policy if exists "Update own profile or admin profiles" on public.profiles;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create policy "Read own profile or admin profiles" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
create policy "Update own profile or admin profiles" on public.profiles
  for update using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

drop trigger if exists protect_profile_authorization_fields on public.profiles;
create or replace function public.protect_profile_authorization_fields()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() and (
    new.id is distinct from old.id or new.email is distinct from old.email or
    new.role is distinct from old.role or new.status is distinct from old.status or
    new.must_change_password is distinct from old.must_change_password
  ) then
    raise exception 'Only an admin can change profile authorization fields.';
  end if;
  return new;
end;
$$;
drop trigger if exists create_student_profile_after_signup on auth.users;
create trigger protect_profile_authorization_fields
  before update on public.profiles
  for each row execute function public.protect_profile_authorization_fields();

create or replace function public.create_student_profile_for_auth_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.email is not null then
    insert into public.profiles (id, email, name, bio, github, role, status)
    values (
      new.id, new.email,
      coalesce(new.raw_user_meta_data->>'name', 'Student'),
      coalesce(new.raw_user_meta_data->>'bio', 'Aspiring Web Developer'),
      coalesce(new.raw_user_meta_data->>'github', ''), 'student', 'pending'
    );
  end if;
  return new;
end;
$$;
create trigger create_student_profile_after_signup
  after insert on auth.users
  for each row execute function public.create_student_profile_for_auth_user();

create table if not exists public.courses (
  id text primary key,
  title text not null,
  slug text unique not null,
  description text not null,
  icon text not null default 'compass',
  order_index integer not null default 1,
  created_at timestamptz default now()
);

create table if not exists public.modules (
  id text primary key,
  course_id text references public.courses(id) on delete cascade,
  title text not null,
  slug text unique not null,
  description text not null,
  category text not null check (category in ('html', 'css', 'js', 'logic', 'react', 'ai')),
  order_index integer not null default 1,
  xp_reward integer not null default 200,
  badge_name text not null,
  badge_icon text not null,
  created_at timestamptz default now()
);

create table if not exists public.lessons (
  id text primary key,
  module_id text references public.modules(id) on delete cascade,
  title text not null,
  slug text not null,
  order_index integer not null default 1,
  xp_reward integer not null default 50,
  duration_mins integer not null default 15,
  summary text not null,
  theory_content text not null,
  starter_code jsonb not null default '{"html": "", "css": "", "js": ""}'::jsonb,
  solution_code jsonb default '{"html": "", "css": "", "js": ""}'::jsonb,
  instructions jsonb not null default '[]'::jsonb,
  tutorial_steps jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.student_module_access (
  id uuid primary key default gen_random_uuid(),
  student_id text not null,
  module_id text references public.modules(id) on delete cascade,
  is_unlocked boolean not null default false,
  unlocked_at timestamptz default now(),
  unique(student_id, module_id)
);

create table if not exists public.student_lesson_progress (
  id uuid primary key default gen_random_uuid(),
  student_id text not null,
  lesson_id text references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz default now(),
  unique(student_id, lesson_id)
);`;

  const seedSql = `-- Run only for an Auth user you created and trust in Supabase.
UPDATE public.profiles
SET role = 'admin', status = 'approved', must_change_password = true,
    name = 'Archmage Admin', avatar = 'crown'
WHERE id = 'REPLACE_WITH_TRUSTED_AUTH_USER_UUID';`;

  const handleCopy = (text: string, type: 'schema' | 'seed') => {
    soundFX.playClick();
    navigator.clipboard.writeText(text);
    if (type === 'schema') {
      setCopiedSchema(true);
      setTimeout(() => setCopiedSchema(false), 2000);
    } else {
      setCopiedSeed(true);
      setTimeout(() => setCopiedSeed(false), 2000);
    }
  };

  const handleReset = () => {
    if (!confirm('Reset local browser database to initial default seed?')) return;
    soundFX.playClick();
    db.resetToFactory();
    setResetSuccess(true);
    setTimeout(() => {
      setResetSuccess(false);
      window.location.reload();
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-500 mb-2">
          <Database className="w-3.5 h-3.5" />
          <span>Cloud & Database Integration</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          Supabase Connection Center
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Verify cloud connectivity, copy SQL migrations, or reset local sandbox cache.
        </p>
      </div>

      {/* Connection Status Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
              isConfigured
                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                : 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
            }`}
          >
            {isConfigured ? <CheckCircle2 className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Supabase Status
            </div>
            <div className="text-lg font-black text-slate-900 dark:text-white">
              {isConfigured ? 'Connected to Supabase Cloud' : 'Running in Zero-Config Hybrid Engine'}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {isConfigured
                ? 'All courses, modules, student locks, and progress query your remote database.'
                : 'Using browser local persistence engine with instant reactivity.'}
            </div>
          </div>
        </div>

        <a
          href="https://supabase.com/dashboard"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <span>Open Supabase Console</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Setup Guide */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Shield className="w-4 h-4 text-indigo-500" />
          <span>How to Connect Your Real Supabase Project</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-black text-indigo-500 text-sm">Step 1</span>
            <div className="font-bold text-slate-800 dark:text-slate-200">Create Project</div>
            <p className="text-slate-400">
              Sign up or log into Supabase and spin up a new Postgres database.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-black text-indigo-500 text-sm">Step 2</span>
            <div className="font-bold text-slate-800 dark:text-slate-200">Set Environment Keys</div>
            <p className="text-slate-400">
              Add your Project URL and Anon API Key to <code>.env.local</code>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-black text-indigo-500 text-sm">Step 3</span>
            <div className="font-bold text-slate-800 dark:text-slate-200">Execute SQL Migration</div>
            <p className="text-slate-400">
              Run <code>supabase/schema.sql</code> in the Supabase SQL Editor.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-black text-indigo-500 text-sm">Step 4</span>
            <div className="font-bold text-slate-800 dark:text-slate-200">Provision Admin Access</div>
            <p className="text-slate-400">
              Create a trusted user in Supabase Auth, then promote that user&apos;s exact profile UUID with the SQL below. Signups create pending student profiles automatically.
            </p>
          </div>
        </div>

        {/* Copy Schema & Seed Action */}
        <div className="pt-2 flex flex-wrap gap-3">
          <button
            onClick={() => handleCopy(schemaSql, 'schema')}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/25 transition-all cursor-pointer"
          >
            {copiedSchema ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedSchema ? 'Copied Schema SQL!' : 'Copy Schema SQL'}</span>
          </button>

          <button
            onClick={() => handleCopy(seedSql, 'seed')}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copiedSeed ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedSeed ? 'Copied Admin SQL!' : 'Copy Admin Promotion SQL'}</span>
          </button>
        </div>
      </div>

      {/* Developer Factory Reset Local Cache */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-amber-500" />
            <span>Reset Demo & Seed State</span>
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Reset all students, test quiz attempts, completed lectures, and curriculum back to original defaults.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{resetSuccess ? 'Resetting...' : 'Factory Reset'}</span>
        </button>
      </div>
    </div>
  );
}
