-- Portfolio backend: projects, skills, profile/settings
-- Run once in Supabase Dashboard -> SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  track text not null default 'software' check (track in ('software','it')),
  title text not null,
  short_description text not null default '',
  long_description text not null default '',
  image text not null default '',
  images text[] not null default '{}',
  technologies text[] not null default '{}',
  category text not null default 'Full Stack',
  featured boolean not null default false,
  live_demo text,
  github text,
  frontend_repo text,
  backend_repo text,
  features text[] not null default '{}',
  badge text,
  challenges text[] not null default '{}',
  solutions text[] not null default '{}',
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  track text not null default 'software' check (track in ('software','it')),
  category text not null,
  skills text[] not null default '{}',
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (track, category)
);

create table if not exists public.profile (
  id int primary key check (id = 1),
  name text not null default 'Abdalla Elnagar',
  role text not null default 'Software Engineer',
  it_role text not null default 'System Administrator',
  location text not null default 'Cairo, Egypt',
  tagline text not null default '',
  bio text not null default '',
  email text not null default '',
  phone text not null default '',
  github text not null default '',
  linkedin text not null default '',
  twitter text not null default '',
  resume text not null default '',
  updated_at timestamptz not null default now()
);

insert into public.profile (id) values (1) on conflict (id) do nothing;

alter table public.projects enable row level security;
alter table public.skills enable row level security;
alter table public.profile enable row level security;

-- Public (anon) read-only; published projects only.
drop policy if exists "public read projects" on public.projects;
create policy "public read projects" on public.projects
  for select to anon, authenticated using (published = true);

drop policy if exists "public read skills" on public.skills;
create policy "public read skills" on public.skills
  for select to anon, authenticated using (true);

drop policy if exists "public read profile" on public.profile;
create policy "public read profile" on public.profile
  for select to anon, authenticated using (true);

-- Writes: only signed-in users (create ONE admin user in Auth, disable sign-ups).
drop policy if exists "auth write projects" on public.projects;
create policy "auth write projects" on public.projects
  for all to authenticated using (true) with check (true);

drop policy if exists "auth write skills" on public.skills;
create policy "auth write skills" on public.skills
  for all to authenticated using (true) with check (true);

drop policy if exists "auth write profile" on public.profile;
create policy "auth write profile" on public.profile
  for all to authenticated using (true) with check (true);
