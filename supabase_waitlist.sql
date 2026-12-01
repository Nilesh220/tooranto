-- Run this SQL in Supabase Dashboard -> SQL Editor
-- Project: https://cpqwygnbiqrchwehctoq.supabase.co
-- Optional dedicated table for website waitlist sign-ups.
-- Until this table is created, /api/waitlist saves riders to `riders` and captains to `captains`.

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  phone text unique not null,
  role text not null default 'rider' check (role in ('rider', 'captain')),
  city text not null default 'Patna',
  source text not null default 'tooranto.com',
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;

drop policy if exists "Allow waitlist insert" on public.waitlist;
create policy "Allow waitlist insert" on public.waitlist
  for insert with check (true);
