# DATABASE INTEGRATION — Supabase PostgreSQL

## Prepared Migrations
1. [001_initial_schema.sql](./supabase/migrations/001_initial_schema.sql) — `publications` (with `tsvector` GIN full-text search index), `publication_revisions`, `redirects`, `media_assets`, and Row-Level Security (RLS).
2. [002_full_studio_schema.sql](./supabase/migrations/002_full_studio_schema.sql) — `learning_paths`, `glossary_entries`, `curated_resources`, `playground_configs`, `scheduled_publications`, `audit_logs`, and RLS policies.

## Required Credentials for Live Serverless Production (Vercel)
Set these in `.env.local` (or Vercel project settings):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only — never expose in client code)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`

> **Honest Status**: No live Supabase credentials are configured in this workspace yet. Therefore, live database connection tests were **not** executed; local file-backed persistence (`content/` + `content/data/*.json` + `content/.revisions/`) is active for local development.
