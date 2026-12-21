-- Work by Pranav Jadhav — Initial Supabase PostgreSQL Schema
-- Optional production CMS backing store (local MDX/JSON mode works without this).

create extension if not exists "pgcrypto";

create type content_type as enum ('article', 'research', 'note', 'experiment', 'case-study');
create type content_status as enum ('draft', 'published');

create table if not exists public.publications (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  type content_type not null default 'article',
  status content_status not null default 'draft',
  featured boolean not null default false,
  title text not null,
  subtitle text,
  summary text not null default '',
  direct_answer text,
  body_mdx text not null default '',
  category text not null default 'Software Engineering',
  category_slug text not null default 'software-engineering',
  tags text[] not null default '{}',
  collection_slug text,
  cover_image text,
  cover_alt text,
  note_color text,
  note_maturity text,
  research_meta jsonb,
  references_json jsonb default '[]'::jsonb,
  faqs_json jsonb default '[]'::jsonb,
  seo_title text,
  seo_description text,
  canonical_url text,
  ai_disclosure text,
  published_at timestamptz,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  search_vector tsvector generated always as (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(summary, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(body_mdx, '')), 'C')
  ) stored,
  unique (type, slug)
);

create index if not exists publications_search_idx on public.publications using gin (search_vector);
create index if not exists publications_status_date_idx on public.publications (status, published_at desc);

create table if not exists public.publication_revisions (
  id uuid primary key default gen_random_uuid(),
  publication_id uuid not null references public.publications(id) on delete cascade,
  title text not null,
  body_mdx text not null,
  saved_at timestamptz not null default now()
);

create table if not exists public.redirects (
  id uuid primary key default gen_random_uuid(),
  source_path text not null unique,
  destination_path text not null,
  permanent boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  mime_type text not null,
  size_bytes bigint not null,
  alt_text text,
  created_at timestamptz not null default now()
);

-- Row-Level Security
alter table public.publications enable row level security;
alter table public.publication_revisions enable row level security;
alter table public.redirects enable row level security;
alter table public.media_assets enable row level security;

-- Public can only read published publications and redirects
create policy "Public read published publications"
  on public.publications for select
  using (status = 'published');

create policy "Authenticated author full access publications"
  on public.publications for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Authenticated author full access revisions"
  on public.publication_revisions for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Public read redirects"
  on public.redirects for select
  using (true);

create policy "Authenticated author manage redirects"
  on public.redirects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Authenticated author manage media"
  on public.media_assets for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
