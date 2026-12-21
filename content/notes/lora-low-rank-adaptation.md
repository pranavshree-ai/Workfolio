---
id: "note-lora-intuition"
title: "LoRA: Low-Rank Adaptation Explained"
slug: "lora-low-rank-adaptation"
type: "note"
status: "published"
date: "2026-12-16"
updated: "2026-12-16"
category: "LLM Engineering"
categorySlug: "llm-engineering"
tags: ["LoRA", "Fine-Tuning", "LLMOps"]
noteColor: "peach"
noteMaturity: "budding"
summary: "Freezing base LLM weights and training compact low-rank update matrices A and B instead."
---

Instead of updating a full weight matrix `W`, **LoRA** freezes `W` and learns two much smaller matrices `A` and `B` of rank `r`:

```text
W' = W + B · A   (where r ≪ d)
```

This slashes optimizer memory and lets you store lightweight task-specific adapters on top of one shared base checkpoint.

Source: [Hu et al. (2021) — LoRA Paper](https://arxiv.org/abs/2106.09685).
