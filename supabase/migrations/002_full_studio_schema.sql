-- Work Studio — Complete Persistent CMS Schema (Migration 002)
-- Extends 001_initial_schema.sql with learning paths, glossary, curated resources,
-- playground configs, scheduled publications, and audit logs.

create table if not exists public.learning_paths (
  slug text primary key,
  title text not null,
  subtitle text not null,
  difficulty text not null,
  estimated_hours text not null,
  accent_hex text not null,
  prerequisites jsonb not null default '[]'::jsonb,
  objectives jsonb not null default '[]'::jsonb,
  chapters jsonb not null default '[]'::jsonb,
  exercises jsonb not null default '[]'::jsonb,
  external_ref jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.glossary_entries (
  slug text primary key,
  term text not null,
  category text not null,
  definition text not null,
  formula text,
  related_href text,
  updated_at timestamptz not null default now()
);

create table if not exists public.curated_resources (
  id text primary key,
  title text not null,
  provider text not null,
  url text not null,
  description text not null,
  resource_type text not null,
  difficulty text not null,
  cost text not null,
  topic text not null,
  last_verified date not null default current_date,
  updated_at timestamptz not null default now()
);

create table if not exists public.playground_configs (
  slug text primary key,
  enabled boolean not null default true,
  default_params jsonb not null default '{}'::jsonb,
  editorial_note text,
  updated_at timestamptz not null default now()
);

create table if not exists public.scheduled_publications (
  id uuid primary key default gen_random_uuid(),
  publication_id uuid references public.publications(id) on delete cascade,
  publish_at timestamptz not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id bigserial primary key,
  actor text not null,
  action text not null,
  target text not null,
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security
alter table public.learning_paths enable row level security;
alter table public.glossary_entries enable row level security;
alter table public.curated_resources enable row level security;
alter table public.playground_configs enable row level security;
alter table public.scheduled_publications enable row level security;
alter table public.audit_logs enable row level security;

-- Public read access for published reference tables
create policy "Public read learning_paths" on public.learning_paths for select using (true);
create policy "Public read glossary_entries" on public.glossary_entries for select using (true);
create policy "Public read curated_resources" on public.curated_resources for select using (true);
create policy "Public read playground_configs" on public.playground_configs for select using (true);

-- Authenticated owner-only writes
create policy "Owner write learning_paths" on public.learning_paths for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Owner write glossary_entries" on public.glossary_entries for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Owner write curated_resources" on public.curated_resources for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Owner write playground_configs" on public.playground_configs for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Owner manage scheduled_publications" on public.scheduled_publications for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Owner read audit_logs" on public.audit_logs for select using (auth.role() = 'authenticated');
