---
id: "note-cosine-similarity"
title: "Cosine Similarity vs. Euclidean Distance"
slug: "cosine-similarity-vs-euclidean-distance"
type: "note"
status: "published"
date: "2026-12-20"
updated: "2026-12-20"
category: "Mathematics"
categorySlug: "mathematics"
tags: ["Math", "RAG", "Vectors", "Embeddings"]
noteColor: "lavender"
noteMaturity: "evergreen"
summary: "When to compare direction (cosine) versus straight-line magnitude (L2) in embedding spaces."
---

Two paragraphs about the same topic with different word counts produce vectors pointing in nearly the same direction but with different lengths. **Cosine similarity** divides out vector magnitudes:

```text
cos(θ) = (A · B) / (‖A‖ ‖B‖)
```

Use **cosine** when direction captures meaning (most Sentence-BERT retrieval tasks) and **L2 / Euclidean** when vectors are already normalized or magnitude carries real scale.

Try the interactive [Cosine Similarity Playground](/playgrounds/cosine-similarity).
