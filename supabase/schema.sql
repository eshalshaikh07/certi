-- CertifyPro Supabase Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
create extension if not exists "pgcrypto";

-- ─── Certificates Table ────────────────────────────────────────────
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  template_id text not null,
  canvas_json jsonb default '{}',
  recipient_name text,
  course_name text,
  issued_date date,
  verification_code text unique not null,
  thumbnail_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- ─── Bulk Jobs Table ──────────────────────────────────────────────
create table if not exists public.bulk_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  total_count int not null default 0,
  completed_count int not null default 0,
  status text not null default 'pending' check (status in ('pending', 'processing', 'completed', 'failed')),
  template_id text,
  file_name text,
  created_at timestamptz default now() not null
);

-- ─── Row Level Security ───────────────────────────────────────────
alter table public.certificates enable row level security;
alter table public.bulk_jobs enable row level security;

-- Users can only access their own certificates
create policy "Users can view own certificates"
  on public.certificates for select
  using (auth.uid() = user_id);

create policy "Users can insert own certificates"
  on public.certificates for insert
  with check (auth.uid() = user_id);

create policy "Users can update own certificates"
  on public.certificates for update
  using (auth.uid() = user_id);

create policy "Users can delete own certificates"
  on public.certificates for delete
  using (auth.uid() = user_id);

-- Public verification lookup (no auth required)
create policy "Anyone can verify certificates"
  on public.certificates for select
  using (true);

-- Bulk jobs
create policy "Users can manage own bulk jobs"
  on public.bulk_jobs for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ─── Indexes ──────────────────────────────────────────────────────
create index if not exists idx_certificates_user_id on public.certificates(user_id);
create index if not exists idx_certificates_verification_code on public.certificates(verification_code);
create index if not exists idx_bulk_jobs_user_id on public.bulk_jobs(user_id);
