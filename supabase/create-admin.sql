-- Create the Auth user in Supabase Dashboard first:
-- Authentication > Users > Add user
-- Email: admin@codegame.dev
-- Use the password you want to sign in with, then run this script.
-- This script promotes that Auth user; it does not create or store a password.

do $$
declare
  admin_user auth.users%rowtype;
begin
  select *
  into admin_user
  from auth.users
  where lower(email) = lower('admin@codegame.dev')
  limit 1;

  if admin_user.id is null then
    raise exception 'Create admin@codegame.dev in Supabase Auth before running this script.';
  end if;

  insert into public.profiles (
    id,
    email,
    name,
    role,
    avatar,
    bio,
    status,
    must_change_password,
    xp,
    level,
    streak_days
  ) values (
    admin_user.id,
    admin_user.email,
    'Archmage Admin',
    'admin',
    'crown',
    'Lead Instructor and Academy Dean of DevQuest.',
    'approved',
    true,
    9999,
    50,
    120
  )
  on conflict (id) do update set
    email = excluded.email,
    name = excluded.name,
    role = excluded.role,
    avatar = excluded.avatar,
    bio = excluded.bio,
    status = excluded.status,
    must_change_password = excluded.must_change_password,
    xp = excluded.xp,
    level = excluded.level,
    streak_days = excluded.streak_days;
end;
$$;