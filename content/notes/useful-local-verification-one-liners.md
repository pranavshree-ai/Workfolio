---
id: "note-qdrant-docker-cmds"
title: "Useful Local Verification One-Liners"
slug: "useful-local-verification-one-liners"
type: "note"
status: "published"
date: "2026-11-26"
updated: "2026-11-26"
category: "Personal Notes"
categorySlug: "personal-notes"
tags: ["CLI", "Next.js", "TypeScript"]
noteColor: "yellow"
noteMaturity: "seed"
summary: "Small commands I reach for before pushing a Next.js + TypeScript build."
---

```bash
npm run typecheck
npm run lint
npm run build
```

Prefer running the narrowest check that validates the change first; run the full build before release or deployment.
