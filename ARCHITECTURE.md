# ARCHITECTURE — Work by Pranav Jadhav

## Stack

- **Framework**: Next.js 15 App Router (TypeScript strict mode, `noUncheckedIndexedAccess: true`)
- **Styling**: Tailwind CSS v4 with CSS custom properties (`src/app/globals.css`)
- **Typography**: `next/font/google` (`Instrument Serif`, `Inter`, `JetBrains Mono`, `Caveat`)
- **Content Pipeline**: Local Markdown/MDX files (`content/`) parsed via `gray-matter`, rendered safely via `marked` + `shiki` + `sanitize-html` (no arbitrary JS execution)
- **Search**: Client command palette (`Cmd+K`/`Ctrl+K`) + `/search` page backed by scored local full-text search (`src/lib/search.ts` & `/api/search`)
- **CMS**: Private single-author `/admin` studio with HMAC-signed `httpOnly` cookie sessions (`src/lib/auth.ts`), server-side auth guards, file upload validation, and automatic slug redirect recording
- **Database Ready**: Optional Supabase PostgreSQL schema (`supabase/migrations/001_initial_schema.sql`) with RLS and `tsvector` full-text search

## Content Directories

```text
content/
  articles/       # Technical essays & guides (published + draft outlines)
  research/       # Working papers, technical reports, research summaries
  notes/          # Digital garden notes (seed, budding, evergreen)
  experiments/    # Lab notebook entries
  case-studies/   # Product & systems architecture breakdowns
  redirects.json  # Auto-recorded permanent slug redirects
```
