-- Maya Jaal Mei — Supabase Postgres Schema
-- Run this in your Supabase SQL Editor

create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  plan text default 'free',
  credits integer default 10,
  created_at timestamptz default now()
);

create table if not exists public.matches (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  companion_id text not null,
  created_at timestamptz default now(),
  unique(user_id, companion_id)
);

create table if not exists public.messages (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  companion_id text not null,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.matches enable row level security;
alter table public.messages enable row level security;

create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can manage own matches" on public.matches for all using (auth.uid() = user_id);
create policy "Users can manage own messages" on public.messages for all using (auth.uid() = user_id);
