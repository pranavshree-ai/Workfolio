# SEO, AEO & GEO Architecture

## Technical SEO
- Static generation / server-rendered HTML across all public routes.
- Unique title, meta description, Open Graph, Twitter cards, and self-referencing canonical URLs (`src/lib/seo.ts`).
- Automatic `/sitemap.xml` (excludes drafts and `/admin`), `/robots.txt` (noindex on preview builds), and `/rss.xml`.
- Valid JSON-LD: `Person`, `WebSite`, `TechArticle`, `ScholarlyArticle`, `Article`, and `BreadcrumbList`.
- Search Console & Bing Webmaster verification hooks via `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`.

## AEO (Answer Engine Optimization)
- Short Answer (`directAnswer`) callout rendered directly in HTML near the top of articles.
- Key Takeaways lists, question-oriented H2 anchors, comparison tables, and structured FAQs where genuinely useful.

## GEO (Generative Engine Optimization)
- Consistent `Person` identity and `sameAs` links connecting `work.pranavjadhav.in` to `pranavjadhav.in`, GitHub, LinkedIn, and Hugging Face.
- Explicit published/updated dates, references, limitations, and clean supplementary `/llms.txt` discovery index.
- `llms.txt` is treated as an experimental supplementary convention, never a guaranteed ranking factor.
