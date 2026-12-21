# ADMIN AUDIT — Work Studio (`/admin`)

## Existing Features Reused (No Duplicate CMS Created)
- `/admin/login` — Single-author email/password sign-in using constant-time verification and HMAC-signed `httpOnly` cookie session (`src/lib/auth.ts`).
- `/admin/content`, `/admin/content/new`, `/admin/content/[id]` — Markdown/MDX CRUD editor with live preview, `localStorage` autosave, SEO/AEO metadata tab, delete support, and slug redirect recording.
- `/admin/media` — Image/PDF listing & validated upload API (`POST /api/admin/media`, MIME whitelist, 10 MB cap).
- `/admin/settings` — Backend mode indicator, auth config status, and redirect rule viewer.

## Newly Implemented in Work Studio
- Upgraded sidebar navigation layout (`src/app/admin/layout.tsx`) brand-named **Work Studio**.
- Upgraded real-count dashboard (`src/app/admin/page.tsx`) showing actual file counts, learning paths, playgrounds, glossary terms, curated resources, and missing-summary health check (no fabricated analytics).
- Secure authenticated draft preview route (`/admin/preview/[id]`).
- Dedicated admin views: `/admin/paths`, `/admin/playgrounds`, `/admin/glossary`, `/admin/resources`, `/admin/calendar`, `/admin/seo`.

## Production Database Note
- Local Markdown/JSON mode is functional for local development and single-instance hosting.
- For **serverless production (Vercel)** where the filesystem is ephemeral, apply `supabase/migrations/001_initial_schema.sql` and wire write operations to Supabase PostgreSQL + Supabase Storage so edits persist without redeployment.
