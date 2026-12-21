---
id: "note-canary-hygiene"
title: "Keep Demo Mode Strictly Off Staging"
slug: "keep-demo-mode-off-staging"
type: "note"
status: "published"
date: "2026-12-06"
updated: "2026-12-06"
category: "Software Engineering"
categorySlug: "software-engineering"
tags: ["Security", "Deployment", "OverXI"]
noteColor: "mint"
noteMaturity: "evergreen"
summary: "A quick reminder from OverXI staging: never expose local mock auth or PGlite sockets to public tunnels."
---

Learned while preparing **OverXI** private staging:

- Mock sign-in and demo scores belong strictly on `localhost` when `DEMO=true`.
- Keep integration setup scripts isolated from demo scripts so nobody accidentally pushes a demo database socket to a preview URL.
- Label illustrative seed data visibly (as in **RupeeRoute**).
