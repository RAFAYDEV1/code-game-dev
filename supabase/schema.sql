-- DevQuest Academy - Supabase SQL Schema
-- Fullstack Gamified Web Development Learning Platform

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES TABLE (Extends or mirrors auth.users or standalone profiles)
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

-- 2. COURSES TABLE
create table if not exists public.courses (
  id text primary key,
  title text not null,
  slug text unique not null,
  description text not null,
  icon text not null default 'compass',
  order_index integer not null default 1,
  created_at timestamptz default now()
);

-- 3. MODULES TABLE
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

-- 4. LESSONS TABLE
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

alter table public.lessons
  add column if not exists tutorial_steps jsonb not null default '[]'::jsonb;

-- 5. QUIZZES TABLE
create table if not exists public.quizzes (
  id text primary key,
  module_id text references public.modules(id) on delete cascade,
  title text not null,
  description text not null,
  passing_percentage integer not null default 70,
  xp_reward integer not null default 150,
  questions jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

-- 6. MINI_PROJECTS TABLE
create table if not exists public.mini_projects (
  id text primary key,
  module_id text references public.modules(id) on delete cascade,
  title text not null,
  description text not null,
  requirements jsonb not null default '[]'::jsonb,
  starter_code jsonb not null default '{"html": "", "css": "", "js": ""}'::jsonb,
  xp_reward integer not null default 300,
  created_at timestamptz default now()
);

-- 7. STUDENT_MODULE_ACCESS (Locks/Unlocks specific modules for specific students!)
create table if not exists public.student_module_access (
  id uuid primary key default gen_random_uuid(),
  student_id text not null,
  module_id text references public.modules(id) on delete cascade,
  is_unlocked boolean not null default false,
  unlocked_at timestamptz default now(),
  unique(student_id, module_id)
);

-- 8. STUDENT_LESSON_PROGRESS
create table if not exists public.student_lesson_progress (
  id uuid primary key default gen_random_uuid(),
  student_id text not null,
  lesson_id text references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz default now(),
  unique(student_id, lesson_id)
);

-- 9. STUDENT_QUIZ_ATTEMPTS
create table if not exists public.student_quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  student_id text not null,
  quiz_id text references public.quizzes(id) on delete cascade,
  score integer not null,
  total integer not null,
  passed boolean not null default false,
  attempted_at timestamptz default now()
);

-- 10. STUDENT_PROJECT_SUBMISSIONS
create table if not exists public.student_project_submissions (
  id uuid primary key default gen_random_uuid(),
  student_id text not null,
  project_id text references public.mini_projects(id) on delete cascade,
  code jsonb not null,
  live_url text,
  github_url text,
  status text not null check (status in ('submitted', 'reviewed', 'approved')) default 'submitted',
  admin_feedback text,
  submitted_at timestamptz default now()
);

-- 11. STUDENT_BADGES
create table if not exists public.student_badges (
  id uuid primary key default gen_random_uuid(),
  student_id text not null,
  badge_name text not null,
  badge_icon text not null,
  description text not null,
  awarded_at timestamptz default now()
);

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.quizzes enable row level security;
alter table public.mini_projects enable row level security;
alter table public.student_module_access enable row level security;
alter table public.student_lesson_progress enable row level security;
alter table public.student_quiz_attempts enable row level security;
alter table public.student_project_submissions enable row level security;
alter table public.student_badges enable row level security;

-- Public read access policies for courses, modules, lessons
create policy "Allow public read courses" on public.courses for select using (true);
create policy "Allow public read modules" on public.modules for select using (true);
create policy "Allow public read lessons" on public.lessons for select using (true);
create policy "Allow public read quizzes" on public.quizzes for select using (true);
create policy "Allow public read mini_projects" on public.mini_projects for select using (true);

-- Profile access is tied to authenticated identities; public signups are created by a trigger.
drop policy if exists "Allow users to read profiles" on public.profiles;
drop policy if exists "Allow profile insert during signup" on public.profiles;
drop policy if exists "Allow profile updates" on public.profiles;
drop policy if exists "Read own profile or admin profiles" on public.profiles;
drop policy if exists "Update own profile or admin profiles" on public.profiles;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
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

create or replace function public.protect_profile_authorization_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is not null and not public.is_admin() and (
    new.id is distinct from old.id or
    new.email is distinct from old.email or
    new.role is distinct from old.role or
    new.status is distinct from old.status or
    new.must_change_password is distinct from old.must_change_password
  ) then
    raise exception 'Only an admin can change profile authorization fields.';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_authorization_fields on public.profiles;
create trigger protect_profile_authorization_fields
  before update on public.profiles
  for each row execute function public.protect_profile_authorization_fields();

create or replace function public.create_student_profile_for_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email is not null then
    insert into public.profiles (id, email, name, bio, github, role, status)
    values (
      new.id,
      new.email,
      coalesce(new.raw_user_meta_data->>'name', 'Student'),
      coalesce(new.raw_user_meta_data->>'bio', 'Aspiring Web Developer'),
      coalesce(new.raw_user_meta_data->>'github', ''),
      'student',
      'pending'
    );
  end if;
  return new;
end;
$$;

drop trigger if exists create_student_profile_after_signup on auth.users;
create trigger create_student_profile_after_signup
  after insert on auth.users
  for each row execute function public.create_student_profile_for_auth_user();

-- Student access policies
drop policy if exists "Allow read module access" on public.student_module_access;
drop policy if exists "Allow manage module access" on public.student_module_access;
drop policy if exists "Read own module access or admin" on public.student_module_access;
drop policy if exists "Admins manage module access" on public.student_module_access;
create policy "Read own module access or admin" on public.student_module_access
  for select using (student_id = auth.uid()::text or public.is_admin());
create policy "Admins manage module access" on public.student_module_access
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Allow read lesson progress" on public.student_lesson_progress;
drop policy if exists "Allow insert lesson progress" on public.student_lesson_progress;
drop policy if exists "Allow update lesson progress" on public.student_lesson_progress;
drop policy if exists "Read own lesson progress or admin" on public.student_lesson_progress;
drop policy if exists "Write own lesson progress or admin" on public.student_lesson_progress;
create policy "Read own lesson progress or admin" on public.student_lesson_progress
  for select using (student_id = auth.uid()::text or public.is_admin());
create policy "Write own lesson progress or admin" on public.student_lesson_progress
  for all using (student_id = auth.uid()::text or public.is_admin())
  with check (student_id = auth.uid()::text or public.is_admin());

drop policy if exists "Allow quiz attempts read/write" on public.student_quiz_attempts;
drop policy if exists "Read own quiz attempts or admin" on public.student_quiz_attempts;
drop policy if exists "Insert own quiz attempts or admin" on public.student_quiz_attempts;
drop policy if exists "Admins manage quiz attempts" on public.student_quiz_attempts;
create policy "Read own quiz attempts or admin" on public.student_quiz_attempts
  for select using (student_id = auth.uid()::text or public.is_admin());
create policy "Insert own quiz attempts or admin" on public.student_quiz_attempts
  for insert with check (student_id = auth.uid()::text or public.is_admin());
create policy "Admins manage quiz attempts" on public.student_quiz_attempts
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Allow project submissions read/write" on public.student_project_submissions;
drop policy if exists "Read own project submissions or admin" on public.student_project_submissions;
drop policy if exists "Insert own project submissions or admin" on public.student_project_submissions;
drop policy if exists "Admins manage project submissions" on public.student_project_submissions;
create policy "Read own project submissions or admin" on public.student_project_submissions
  for select using (student_id = auth.uid()::text or public.is_admin());
create policy "Insert own project submissions or admin" on public.student_project_submissions
  for insert with check (student_id = auth.uid()::text or public.is_admin());
create policy "Admins manage project submissions" on public.student_project_submissions
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Allow badges read/write" on public.student_badges;
drop policy if exists "Read own badges or admin" on public.student_badges;
drop policy if exists "Admins manage badges" on public.student_badges;
create policy "Read own badges or admin" on public.student_badges
  for select using (student_id = auth.uid()::text or public.is_admin());
create policy "Admins manage badges" on public.student_badges
  for all using (public.is_admin()) with check (public.is_admin());
