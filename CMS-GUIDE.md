# CMS GUIDE — Work Studio

## Accessing Work Studio
1. Set `ADMIN_EMAIL`, `ADMIN_PASSWORD` (8+ chars), and `ADMIN_SESSION_SECRET` (16+ chars) in `.env.local` or Vercel Environment Variables.
2. Navigate to `/admin/login` and sign in.
3. Unauthenticated visitors are redirected to `/admin/login` and all `/admin` routes carry `X-Robots-Tag: noindex, nofollow, noarchive`.

## Managing Content
- Use **All content** or **New entry** to create Articles, Research Papers, Notes, Experiments, or Case Studies.
- Switch between **Write**, **Preview**, and **SEO & AEO** tabs inside the editor.
- Use **Preview** on the Dashboard to inspect unpublished drafts safely at `/admin/preview/[id]`.
- Keep unfinished work in `Draft` status so it stays excluded from public routes, sitemap, RSS, and search.
