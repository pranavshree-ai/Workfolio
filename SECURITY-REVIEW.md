# SECURITY REVIEW — Work by Pranav Jadhav

## Verified Protections
- **Owner-only Admin Auth**: Single-owner credentials checked with `crypto.timingSafeEqual`; sessions use HMAC-SHA256 signed `httpOnly`, `sameSite=lax`, `secure` (in production) cookies (`src/lib/auth.ts`).
- **Tamper Rejection**: Covered by Vitest unit test (`rejects tampered tokens`).
- **API Authorization**: Every `/api/admin/*` route verifies `getAdminSession()` server-side and returns `401 Unauthorized` when missing/invalid.
- **Draft Privacy**: Drafts are filtered out of public pages, `/api/search`, `/sitemap.xml`, `/rss.xml`, and `/llms.txt`. Draft previews live exclusively under authenticated `/admin/preview/[id]`.
- **Safe Content Rendering**: Markdown rendered via `marked` + `shiki` + `sanitize-html` allowlist. No arbitrary database-supplied JS or MDX execution.
- **Safe Uploads**: MIME allowlist (`image/png`, `image/jpeg`, `image/webp`, `application/pdf`), 10 MB size cap, sanitized filenames.
- **Rate Limiting**: Sliding-window limiter active on `/api/contact` and `/api/admin/login`.
- **No Indexing on Admin**: `X-Robots-Tag: noindex, nofollow, noarchive` header set in `next.config.ts` and disallowed in `robots.ts`.
- **RLS Ready**: Both Supabase SQL migrations enable Row-Level Security on every table.
