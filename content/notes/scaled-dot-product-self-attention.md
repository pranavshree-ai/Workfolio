---
id: "note-self-attention"
title: "Scaled Dot-Product Self-Attention"
slug: "scaled-dot-product-self-attention"
type: "note"
status: "published"
date: "2026-12-17"
updated: "2026-12-17"
category: "LLM Engineering"
categorySlug: "llm-engineering"
tags: ["Transformers", "Attention", "Deep Learning"]
noteColor: "yellow"
noteMaturity: "budding"
summary: "Why dividing QKᵀ by √dₖ keeps softmax gradients healthy in transformer blocks."
---

In a transformer, each token attends to every other token using Query, Key, and Value projections:

```text
Attention(Q, K, V) = softmax((Q · Kᵀ) / √dₖ) · V
```

Without the `√dₖ` scaling factor, large dot products push softmax into near-zero gradient flat zones.

Explore temperature effects in the [Transformer Attention Lab](/playgrounds/transformer-attention).
