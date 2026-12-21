# PUBLISHING WORKFLOW

1. **Draft**: Create or edit an entry in Work Studio (`/admin/content/new`). Autosave persists locally in browser storage while writing.
2. **Verify**: Check technical accuracy, source citations, AI assistance disclosure, and honest limitations. Ensure working papers are never labeled peer-reviewed.
3. **Preview**: Inspect rendered Markdown, code blocks, and headings at `/admin/preview/[id]`.
4. **Publish**: Switch status to `Published` and save. (For Vercel serverless persistence without redeployment, connect Supabase PostgreSQL using `supabase/migrations/001_initial_schema.sql`.)
5. **Post-check**: Verify the public URL, `/sitemap.xml`, `/rss.xml`, and `/search`.
