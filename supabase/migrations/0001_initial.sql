-- Schema bootstrap for the Newcomer Classroom platform
create extension if not exists "uuid-ossp";

create table if not exists public.profiles (
  id uuid primary key default uuid_generate_v4(),
  auth_user_id uuid references auth.users(id),
  email text unique not null,
  full_name text not null,
  role text not null check (role in ('teacher', 'student')),
  language_level text not null default 'foundation',
  avatar_url text,
  bio text,
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text not null,
  language_level text not null,
  tags text[] default '{}',
  teacher_id uuid not null references public.profiles(id),
  thumbnail_url text,
  duration_minutes integer default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text,
  video_url text not null,
  transcript_url text,
  lesson_order integer not null default 1,
  duration_minutes integer default 0,
  release_date date default now()
);

create table if not exists public.assignments (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid not null references public.courses(id) on delete cascade,
  lesson_id uuid references public.lessons(id),
  title text not null,
  description text not null,
  attachment_url text,
  due_date timestamptz,
  assigned_profile_ids uuid[] default '{}'
);

create table if not exists public.lesson_comments (
  id uuid primary key default uuid_generate_v4(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  author_id uuid not null references public.profiles(id),
  content text not null,
  resolved boolean not null default false,
  pinned_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.class_sessions (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid not null references public.courses(id) on delete cascade,
  lesson_id uuid references public.lessons(id),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  mode text not null default 'online',
  location text not null,
  profile_ids uuid[] default '{}'
);

create table if not exists public.enrolments (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid not null references public.courses(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'active'
);

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.assignments enable row level security;
alter table public.lesson_comments enable row level security;
alter table public.class_sessions enable row level security;
alter table public.enrolments enable row level security;

-- Example policies – adjust as needed
create policy "profiles are self managed"
  on public.profiles
  for select using (auth.uid() = auth_user_id);

create policy "teachers manage their courses"
  on public.courses
  for all
  using (exists(select 1 from public.profiles p where p.id = teacher_id and p.auth_user_id = auth.uid()));

