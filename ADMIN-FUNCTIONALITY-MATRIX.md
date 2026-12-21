# ADMIN FUNCTIONALITY MATRIX — Work Studio

| Feature / Route | Status | Storage / Mechanism |
| --- | --- | --- |
| `/admin/login` (Auth) | **Functional** | HMAC-signed `httpOnly` cookie session, timing-safe password check, rate limiting |
| `/admin` (Dashboard) | **Functional** | Real computed counts (articles, notes, research, drafts, paths, playgrounds, glossary, resources, missing summaries) |
| `/admin/content`, `/new`, `/[id]` | **Functional** | Full Markdown CRUD, autosave, live preview, SEO/AEO fields, `revalidatePath`, revision snapshots (`content/.revisions/`) |
| `/api/admin/content/[id]/restore` | **Functional** | Restores any saved revision snapshot and revalidates public pages |
| `/api/admin/content/[id]/duplicate` | **Functional** | Duplicates any publication as a new draft copy |
| `/admin/preview/[id]` | **Functional** | Authenticated draft preview (`noindex`) |
| `/admin/paths` | **Functional** | Persistent chapter/lesson ordering saved to `content/data/learning-paths.json` + `revalidatePath` |
| `/admin/glossary` | **Functional** | Add, update, and delete glossary terms persistently in `content/data/glossary.json` + `revalidatePath` |
| `/admin/resources` | **Functional** | Add, update, and delete curated resources persistently in `content/data/resources.json` + `revalidatePath` |
| `/admin/media` | **Functional** | Validated image (PNG/JPEG/WebP) and PDF uploads (max 10 MB) |
| `/admin/playgrounds` | **Read-only catalog** | Lists approved interactive React simulations (arbitrary JS via CMS intentionally disallowed for security) |
| `/admin/calendar` | **Read-only draft list** | Shows active drafts; automated cron publishing requires Supabase + Vercel Schedules/Cron |
| `/admin/seo` | **Functional audit** | Displays canonical host, short/missing summaries, redirect count, and SEO endpoint links |
| `/admin/settings` | **Functional status** | Shows backend mode, auth config status, and slug redirects |
