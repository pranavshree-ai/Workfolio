---
id: "note-marathi-pdf-gotchas"
title: "Marathi PDF Extraction Gotchas"
slug: "marathi-pdf-extraction-gotchas"
type: "note"
status: "published"
date: "2026-12-09"
updated: "2026-12-09"
category: "Data Science"
categorySlug: "data-science"
tags: ["Marathi NLP", "PDF", "OCR", "GRGPT"]
noteColor: "lavender"
noteMaturity: "budding"
summary: "Why Devanagari ligatures and legacy fonts break naive PDF text extractors before embeddings ever run."
---

When indexing regional government PDFs, watch out for:

- Legacy non-Unicode Devanagari fonts that extract as garbled ASCII characters.
- Multi-column circular headers bleeding straight into table rows.
- Mixed English resolution codes embedded inside Marathi sentences.

Always inspect raw extracted text samples **before** kicking off a million-chunk embedding job.
