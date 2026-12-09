-- Leads table for the garage-epoxy landing page.
-- Safe to run on a NEW Supabase project, or on the project the commercial page already uses
-- (it only adds missing columns and relaxes the commercial page's NOT NULL email).

create table if not exists public.leads (
  id            bigint generated always as identity primary key,
  name          text not null,
  phone         text not null,
  zip           text,
  service       text,
  size          text,
  message       text,
  service_line  text,
  gclid         text,
  utm_source    text,
  utm_medium    text,
  utm_campaign  text,
  created_at    timestamptz not null default now()
);

alter table public.leads
  add column if not exists zip          text,
  add column if not exists service      text,
  add column if not exists size         text,
  add column if not exists message      text,
  add column if not exists service_line text;

-- The commercial page's table requires email; garage leads don't collect one.
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'leads' and column_name = 'email' and is_nullable = 'NO'
  ) then
    alter table public.leads alter column email drop not null;
  end if;
end $$;

-- Only the server (service role key) writes; no public access.
alter table public.leads enable row level security;
