create extension if not exists pgcrypto;

create table if not exists clubs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sport text not null default 'rugby_union',
  timezone text not null default 'America/Argentina/Buenos_Aires',
  created_at timestamptz not null default now()
);

create table if not exists users (
  id uuid primary key,
  club_id uuid references clubs(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null check (role in ('admin', 'coach', 'analyst', 'player')),
  athlete_id uuid null,
  created_at timestamptz not null default now()
);

create table if not exists athletes (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references clubs(id) on delete cascade,
  external_id text,
  full_name text not null,
  short_name text,
  position_group text,
  squad_label text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (club_id, external_id),
  unique (club_id, full_name)
);

create table if not exists activities (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references clubs(id) on delete cascade,
  external_id text,
  name text not null,
  activity_type text not null check (activity_type in ('match', 'training', 'test')),
  opponent text,
  occurred_at timestamptz not null,
  season_label text,
  source text not null check (source in ('catapult_csv', 'catapult_api', 'manual')),
  created_at timestamptz not null default now()
);

create table if not exists raw_imports (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references clubs(id) on delete cascade,
  activity_id uuid references activities(id) on delete set null,
  source text not null check (source in ('catapult_csv', 'catapult_api')),
  file_name text not null,
  storage_path text,
  status text not null check (status in ('uploaded', 'parsed', 'failed')),
  uploaded_by uuid references users(id) on delete set null,
  import_hash text not null,
  row_count integer,
  error_summary text,
  created_at timestamptz not null default now(),
  unique (club_id, import_hash)
);

create table if not exists match_metrics (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references clubs(id) on delete cascade,
  athlete_id uuid not null references athletes(id) on delete cascade,
  activity_id uuid not null references activities(id) on delete cascade,
  raw_import_id uuid references raw_imports(id) on delete set null,
  position_group text,
  total_distance_m numeric(10,2) not null,
  distance_per_min_m numeric(10,2) not null,
  max_velocity_mps numeric(10,2) not null,
  accelerations_count integer not null default 0,
  decelerations_count integer not null default 0,
  explosive_actions_count integer not null default 0,
  minutes_played integer,
  raw_tags jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (athlete_id, activity_id)
);

create table if not exists benchmark_sets (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references clubs(id) on delete cascade,
  name text not null,
  scope text not null check (scope in ('team', 'position', 'athlete')),
  metric_key text not null,
  comparator text not null check (comparator in ('season_average', 'rolling_3', 'best')),
  position_group text,
  athlete_id uuid references athletes(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists report_runs (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references clubs(id) on delete cascade,
  activity_id uuid not null references activities(id) on delete cascade,
  audience text not null check (audience in ('coach', 'player', 'staff')),
  status text not null check (status in ('draft', 'published')),
  generated_by uuid references users(id) on delete set null,
  payload jsonb not null default '{}'::jsonb,
  pdf_storage_path text,
  generated_at timestamptz not null default now()
);
