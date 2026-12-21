# Work by Pranav Jadhav

Personal digital publication, research journal, and engineering knowledge base for **Pranav Jadhav** (`https://work.pranavjadhav.in`), paired with the main portfolio at `https://pranavjadhav.in`.

## Highlights

- **Editorial Magazine + Researcher's Desk Aesthetic**: Warm beige outer canvas (`#F0EBE1`), crisp off-white paper container (`#FDFCF9`), Instrument Serif display typography, Inter body text, JetBrains Mono metadata, Caveat handwritten notes, and selective pastel categorization cards.
- **Ramp-Inspired 3D Research Showcase**: Layered interactive paper stack for working papers and technical reports with online HTML reading, BibTeX/APA/plain-text citations, and downloadable PDFs.
- **Complete Route Architecture**: Home, Articles, Research, Notes (Digital Garden), Experiments, Case Studies, Library, Collections, Topics, Archive, Search (Cmd+K / Ctrl+K), About, Contact, Editorial Policy, Privacy, RSS, Sitemap, Robots, `llms.txt`, and private `/admin` CMS.
- **Local MDX/Markdown Mode + Supabase Ready**: Runs out of the box from `content/` with zero external credentials; includes a complete PostgreSQL + RLS migration at `supabase/migrations/001_initial_schema.sql`.
- **SEO, AEO & GEO Infrastructure**: Per-page canonical metadata, Open Graph, valid JSON-LD (`Person`, `WebSite`, `TechArticle`, `ScholarlyArticle`, `BreadcrumbList`), direct-answer callout boxes, key takeaways, FAQs, RSS, sitemap, and `llms.txt`.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit `http://localhost:3000`.

## Scripts

- `npm run dev` — Start development server (Turbopack)
- `npm run build` — Production build
- `npm run typecheck` — Strict TypeScript check
- `npm run lint` — ESLint check
- `npm test` — Run Vitest unit tests
- `npm run generate:pdfs` — Regenerate static working paper PDFs in `public/papers/`

## Documentation

- [CONTEXT.md](./CONTEXT.md) — Verified identity and project context
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Technical architecture and data flow
- [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) — Color tokens, typography, and layout rules
- [CONTENT-GUIDELINES.md](./CONTENT-GUIDELINES.md) — Editorial standards and draft rules
- [SEO-AEO-GEO.md](./SEO-AEO-GEO.md) — Search, answer, and generative engine setup
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Vercel deployment, domain, and Search Console guide
- [VERIFICATION.md](./VERIFICATION.md) — Verification report and unresolved blockers
- [portfolio-integration.patch](./portfolio-integration.patch) — Optional patch to add a "Writing & Research" link to the parent portfolio (not applied automatically)
