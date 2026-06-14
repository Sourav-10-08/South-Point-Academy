-- ============================================================================
-- South Point Academy — PostgreSQL schema for Supabase
-- ----------------------------------------------------------------------------
-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query).
-- It is idempotent-ish: safe to run on a fresh project.
-- ============================================================================

-- Extensions ----------------------------------------------------------------
create extension if not exists "pgcrypto"; -- for gen_random_uuid()

-- Enums ---------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'admission_status') then
    create type admission_status as enum ('Pending', 'Approved', 'Rejected');
  end if;
end$$;

-- ============================================================================
-- TABLES
-- ============================================================================

-- Teachers / Faculty --------------------------------------------------------
create table if not exists public.teachers (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  photo         text,
  qualification text not null,
  experience    text not null,
  subject       text not null,
  bio           text,
  display_order integer not null default 0,
  created_at    timestamptz not null default now()
);

-- Admission applications ----------------------------------------------------
create table if not exists public.admissions (
  id            uuid primary key default gen_random_uuid(),
  student_name  text not null,
  parent_name   text not null,
  email         text not null,
  phone         text not null,
  class_applied text not null,
  message       text,
  status        admission_status not null default 'Pending',
  created_at    timestamptz not null default now()
);

-- Events --------------------------------------------------------------------
create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  description text not null,
  image       text,
  location    text,
  event_date  date not null,
  created_at  timestamptz not null default now()
);

-- News & Notices ------------------------------------------------------------
create table if not exists public.news (
  id             uuid primary key default gen_random_uuid(),
  title          text not null,
  slug           text not null unique,
  content        text not null,
  excerpt        text,
  featured_image text,
  is_notice      boolean not null default false,
  created_at     timestamptz not null default now()
);

-- Gallery -------------------------------------------------------------------
create table if not exists public.gallery (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  image_url  text not null,
  category   text not null default 'Campus',
  created_at timestamptz not null default now()
);

-- Contact messages ----------------------------------------------------------
create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  phone      text,
  message    text not null,
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);

-- Newsletter subscribers ----------------------------------------------------
create table if not exists public.newsletter_subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  created_at timestamptz not null default now()
);

-- Helpful indexes -----------------------------------------------------------
create index if not exists idx_events_date on public.events (event_date desc);
create index if not exists idx_news_created on public.news (created_at desc);
create index if not exists idx_gallery_category on public.gallery (category);
create index if not exists idx_admissions_status on public.admissions (status);

-- ============================================================================
-- ROW LEVEL SECURITY
-- ----------------------------------------------------------------------------
-- Public (anon) users:
--   * may READ published content (teachers, events, news, gallery)
--   * may INSERT into admissions, contact_messages, newsletter_subscribers
-- Authenticated admins:
--   * full access to everything (managed via the dashboard)
-- The service-role key (used by trusted server code) bypasses RLS entirely.
-- ============================================================================

alter table public.teachers              enable row level security;
alter table public.admissions            enable row level security;
alter table public.events                enable row level security;
alter table public.news                  enable row level security;
alter table public.gallery               enable row level security;
alter table public.contact_messages      enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- ---- Public read access for content tables --------------------------------
drop policy if exists "Public read teachers" on public.teachers;
create policy "Public read teachers" on public.teachers
  for select using (true);

drop policy if exists "Public read events" on public.events;
create policy "Public read events" on public.events
  for select using (true);

drop policy if exists "Public read news" on public.news;
create policy "Public read news" on public.news
  for select using (true);

drop policy if exists "Public read gallery" on public.gallery;
create policy "Public read gallery" on public.gallery
  for select using (true);

-- ---- Public insert for lead-capture tables --------------------------------
drop policy if exists "Public submit admissions" on public.admissions;
create policy "Public submit admissions" on public.admissions
  for insert with check (true);

drop policy if exists "Public submit contact" on public.contact_messages;
create policy "Public submit contact" on public.contact_messages
  for insert with check (true);

drop policy if exists "Public subscribe newsletter" on public.newsletter_subscribers;
create policy "Public subscribe newsletter" on public.newsletter_subscribers
  for insert with check (true);

-- ---- Authenticated (admin) full access ------------------------------------
-- A single helper macro pattern: grant authenticated users full CRUD.
do $$
declare
  t text;
begin
  foreach t in array array[
    'teachers','admissions','events','news','gallery',
    'contact_messages','newsletter_subscribers'
  ]
  loop
    execute format('drop policy if exists "Admin all %1$s" on public.%1$s;', t);
    execute format(
      'create policy "Admin all %1$s" on public.%1$s for all to authenticated using (true) with check (true);',
      t
    );
  end loop;
end$$;

-- ============================================================================
-- STORAGE BUCKET (run once; safe to re-run)
-- ----------------------------------------------------------------------------
-- Creates a public bucket named "media" for gallery / teacher / event images.
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- Public read of objects in the media bucket.
drop policy if exists "Public read media" on storage.objects;
create policy "Public read media" on storage.objects
  for select using (bucket_id = 'media');

-- Authenticated admins can upload / update / delete media.
drop policy if exists "Admin write media" on storage.objects;
create policy "Admin write media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media');

drop policy if exists "Admin update media" on storage.objects;
create policy "Admin update media" on storage.objects
  for update to authenticated using (bucket_id = 'media');

drop policy if exists "Admin delete media" on storage.objects;
create policy "Admin delete media" on storage.objects
  for delete to authenticated using (bucket_id = 'media');
