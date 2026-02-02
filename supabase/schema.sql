-- Supabase RBAC + Core tables (MVP)
-- Apply this in Supabase SQL editor.

-- Extensions (Supabase usually enables these, but keep gen_random_uuid safe)
create extension if not exists pgcrypto;

-- 1) Teams
create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now()
);

-- 2) Memberships (user → team)
create table if not exists public.memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  team_id uuid not null references public.teams(id) on delete cascade,
  role text not null check (role in ('coach','admin','player')),
  created_at timestamptz not null default now(),
  unique (user_id, team_id, role)
);

create index if not exists memberships_user_id_idx on public.memberships(user_id);
create index if not exists memberships_team_id_idx on public.memberships(team_id);

-- 3) Matches (per team)
create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  starts_at timestamptz not null,
  opponent text not null,
  location text not null check (location in ('home','away')),
  status text not null default 'preparation' check (status in ('preparation','convocations','done','cancelled')),
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists matches_team_id_idx on public.matches(team_id);
create index if not exists matches_starts_at_idx on public.matches(starts_at);

-- 4) Enable RLS
alter table public.teams enable row level security;
alter table public.memberships enable row level security;
alter table public.matches enable row level security;

-- 5) Policies
-- Teams are visible to members of that team
drop policy if exists "teams_select_members" on public.teams;
create policy "teams_select_members" on public.teams
for select
to authenticated
using (
  exists (
    select 1
    from public.memberships m
    where m.team_id = teams.id
      and m.user_id = auth.uid()
  )
);

-- Memberships can be read by the authenticated user (self)
drop policy if exists "memberships_select_self" on public.memberships;
create policy "memberships_select_self" on public.memberships
for select
to authenticated
using (user_id = auth.uid());

-- Matches: coaches/admins can read/write for their teams
-- SELECT
drop policy if exists "matches_select_team_staff" on public.matches;
create policy "matches_select_team_staff" on public.matches
for select
to authenticated
using (
  exists (
    select 1
    from public.memberships m
    where m.team_id = matches.team_id
      and m.user_id = auth.uid()
      and m.role in ('coach','admin')
  )
);

-- INSERT
drop policy if exists "matches_insert_team_staff" on public.matches;
create policy "matches_insert_team_staff" on public.matches
for insert
to authenticated
with check (
  exists (
    select 1
    from public.memberships m
    where m.team_id = matches.team_id
      and m.user_id = auth.uid()
      and m.role in ('coach','admin')
  )
);

-- UPDATE
drop policy if exists "matches_update_team_staff" on public.matches;
create policy "matches_update_team_staff" on public.matches
for update
to authenticated
using (
  exists (
    select 1
    from public.memberships m
    where m.team_id = matches.team_id
      and m.user_id = auth.uid()
      and m.role in ('coach','admin')
  )
)
with check (
  exists (
    select 1
    from public.memberships m
    where m.team_id = matches.team_id
      and m.user_id = auth.uid()
      and m.role in ('coach','admin')
  )
);

-- DELETE
drop policy if exists "matches_delete_team_staff" on public.matches;
create policy "matches_delete_team_staff" on public.matches
for delete
to authenticated
using (
  exists (
    select 1
    from public.memberships m
    where m.team_id = matches.team_id
      and m.user_id = auth.uid()
      and m.role in ('coach','admin')
  )
);

-- 6) Seed demo teams (optional)
insert into public.teams (name)
values ('Seniors A'), ('Seniors B'), ('U15')
on conflict do nothing;

-- Optional: seed a couple of matches for quick UI testing (safe to re-run)
insert into public.matches (team_id, starts_at, opponent, location, status)
select t.id, now() + interval '7 days', 'FC Exemple', 'home', 'preparation'
from public.teams t
where t.name = 'Seniors A'
on conflict do nothing;
