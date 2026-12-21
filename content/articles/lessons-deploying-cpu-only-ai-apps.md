---
id: "draft-cpu-only-ai"
title: "Lessons from Deploying CPU-Only AI Applications (Draft Outline)"
slug: "lessons-deploying-cpu-only-ai-apps"
type: "article"
status: "draft"
date: "2026-12-20"
category: "Machine Learning"
categorySlug: "machine-learning"
tags: ["CPU Inference", "ONNX", "Deployment", "Draft"]
summary: "Draft outline documenting practical cost, quantization, and latency trade-offs when GPU hosting is unavailable."
---

> **Status: Draft outline.** Pending verified cold-start and concurrency measurements on target CPU instances.

## Planned Sections
1. Choosing model sizes that fit realistic RAM ceilings.
2. ONNX Runtime thread tuning and quantization checks.
3. Caching embeddings and frequent queries effectively.
