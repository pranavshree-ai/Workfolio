---
id: "note-rrf-formula"
title: "Reciprocal Rank Fusion (RRF) Cheat Sheet"
slug: "reciprocal-rank-fusion-cheat-sheet"
type: "note"
status: "published"
date: "2026-12-19"
updated: "2026-12-19"
category: "Personal Notes"
categorySlug: "personal-notes"
tags: ["RAG", "BM25", "Search", "Math"]
noteColor: "yellow"
noteMaturity: "evergreen"
summary: "Combining dense vector rankings with sparse BM25 rankings without brittle score normalization."
---

Dense cosine similarity and BM25 lexical scores live on completely different scales. Instead of tuning fragile linear weights, **Reciprocal Rank Fusion** merges rankings by position alone:

```text
RRF(d) = sum over rankers r of  1 / (k + rank_r(d))
```

Starting with `k = 60` is a reliable default across hybrid Qdrant/FAISS + Rank-BM25 pipelines.

Related: [Preventing Hallucinations in RAG](/articles/preventing-hallucinations-in-rag).
