# BROWSER E2E REPORT — Playwright Chromium

Executed: 2026-12-21 against production build (`npm run start`) using independently launched Chromium 161.0.8219.4 installed at `E:\pw-browsers`.

## Test Results (`npx playwright test --reporter=list`)

**8 / 8 tests passed (40.0s)**

| Test | Result |
| --- | --- |
| Homepage renders cleanly at `1440px` | **PASSED** (`verification-screenshots/home-1440.png`) |
| Homepage renders cleanly at `1280px` | **PASSED** (`verification-screenshots/home-1280.png`) |
| Homepage renders cleanly at `768px` | **PASSED** (`verification-screenshots/home-768.png`) |
| Homepage renders cleanly at `390px` | **PASSED** (`verification-screenshots/home-390.png`) |
| Core routes + SEO endpoints (`/articles`, `/research`, `/notes`, `/paths`, `/playgrounds`, `/glossary`, `/library`, `/about`, `/sitemap.xml`, `/robots.txt`, `/rss.xml`, `/llms.txt`) return 200 | **PASSED** |
| Unauthenticated admin APIs (`/api/admin/content`, `/paths`, `/glossary`, `/resources`) return 401 | **PASSED** |
| Unauthenticated `POST /api/cron/publish` returns 401 or 503 | **PASSED** |
| Interactive Cosine Similarity playground renders & displays simulation notice | **PASSED** (`verification-screenshots/playground-cosine.png`) |

## Visual Inspection Notes

- **`home-390.png`**: Clean mobile header, crisp typography, well-spaced 2×2 project card grid, zero horizontal overflow.
- **`playground-cosine.png`**: High editorial polish — warm canvas, Instrument Serif display title, crisp SVG vector chart, terracotta sliders, and exact `0.766` cosine readout.
- **`home-1440.png` observation** (no edits made because `SpatialHero.tsx` was locked by instruction):
  - Several PNG hero cards had not finished decoding during the immediate screenshot frame (lazy loading) and the inner-right `SwiftCode` card subtly touches the trailing characters of `documenting.`. Recommend adding `priority` + slightly nudging the right card outward only if owner approves editing `SpatialHero.tsx`.
