# DEPLOYMENT GUIDE — work.pranavjadhav.in

## 1. Vercel Deployment

1. Import this repository as a **separate** Vercel project (do not overwrite `pranavjadhav.in`).
2. Configure Environment Variables from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL=https://work.pranavjadhav.in`
   - `NEXT_PUBLIC_PARENT_PORTFOLIO_URL=https://pranavjadhav.in`
   - `ADMIN_EMAIL=pranav.shree96@gmail.com`
   - `ADMIN_PASSWORD=<strong-password>`
   - `ADMIN_SESSION_SECRET=<64-char-random-hex>`
   - Optional: `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, Supabase vars.
3. Attach custom domain `work.pranavjadhav.in` in Vercel → Domains and add the CNAME record provided by Vercel to your DNS provider.
4. Confirm preview deployments set `VERCEL_ENV=preview` so `robots.txt` and meta tags emit `noindex`.

## 2. Optional Supabase Database Migration

Run `supabase/migrations/001_initial_schema.sql` inside the Supabase SQL Editor to enable PostgreSQL storage, RLS policies, and `tsvector` full-text search.

## 3. Post-Launch Verification

- Submit `https://work.pranavjadhav.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Verify `/rss.xml`, `/robots.txt`, `/llms.txt`, and `/papers/*.pdf` return HTTP 200.
- Confirm `/admin` redirects unauthenticated requests to `/admin/login` and carries `X-Robots-Tag: noindex`.
