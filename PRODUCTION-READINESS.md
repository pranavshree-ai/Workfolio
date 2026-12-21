# PRODUCTION READINESS — Final Acceptance Matrix

| Feature | Status | Notes |
| --- | --- | --- |
| Preserved Hero & Header (`SpatialHero.tsx`, `SiteHeader.tsx`) | **Verified locally** | Untouched; confirmed via Playwright screenshots |
| Dual-Provider Storage (`CONTENT_STORE=local \| supabase`) | **Verified locally** | Fails safely on Vercel production when Supabase env vars missing |
| Supabase PostgreSQL Migrations (`001` & `002`) | **Implemented but unverified** | SQL migrations ready; awaiting live Supabase credentials |
| Full Idempotent Importer (`scripts/import-to-supabase.mjs`) | **Verified locally (dry-run)** | 54 publications (22 published, 32 drafts), 6 paths, 20 glossary, 50 resources |
| Supabase Storage Media Uploads | **Implemented but unverified** | Route wired (`src/app/api/admin/media/route.ts`); live bucket pending credentials |
| Scheduled Publishing Cron (`POST /api/cron/publish`) | **Verified locally (auth guard)** | Rejects unauthenticated calls (401/503); live cron pending Supabase + `CRON_SECRET` |
| Work Studio Admin CMS (CRUD, Revisions, Duplicate, Restore) | **Verified locally** | All APIs return 401 when unauthenticated |
| Learning Paths, Glossary & Resources Managers | **Verified locally** | Persistent CRUD UIs + `revalidatePath` |
| 10 Interactive Visual Playgrounds | **Verified locally** | 16/16 Vitest unit tests + Playwright visual test passed |
| 50 Verified Curated Resources | **Verified locally** | Seeded in `content/data/resources.json` |
| 11 New Article Drafts + 18 New Note Drafts | **Verified locally** | Saved safely as `status: "draft"` for owner review |
| Playwright Multi-Viewport E2E (`1440/1280/768/390px`) | **Verified locally** | 8/8 tests passed on Chromium 161 (`E:\pw-browsers`) |
| Live Supabase DB Acceptance Test | **Blocked** | Requires `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` |
| Public Production Deployment / DNS | **Blocked (awaiting approval)** | Not deployed publicly or modified in DNS |
