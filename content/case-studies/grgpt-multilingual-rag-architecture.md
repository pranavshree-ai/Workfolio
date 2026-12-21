---
id: "cs-grgpt-architecture"
title: "GRGPT: Domain-Restricted RAG Over 1M+ Government Vectors"
subtitle: "Case study covering problem framing, stack choices, bilingual UX, and engineering lessons from building GRGPT."
slug: "grgpt-multilingual-rag-architecture"
type: "case-study"
status: "published"
featured: true
date: "2026-12-17"
updated: "2026-12-18"
category: "Product Building"
categorySlug: "product-building"
tags: ["GRGPT", "RAG", "Qdrant", "FastAPI", "React"]
collection: "production-rag-systems"
summary: "An engineering case study on building GRGPT, a bilingual Marathi and English RAG assistant over 100K+ Maharashtra Government Resolution and tender PDFs."
coverImage: "/images/project-grgpt.png"
coverAlt: "GRGPT application case study visual"
keyTakeaways:
  - "Indexed 1,037,086 vector chunks across 100K+ PDFs in Qdrant."
  - "Achieved 2–3 second relevant-context retrieval for interactive chat."
  - "Prioritized answer correctness and zero-hallucination guardrails over open-ended fluency."
---

## Context & Role

As Data Analytics Intern (AI/ML) at **Fourise Software Solutions Pvt. Ltd.**, I led an engineering team building **GRGPT** — a specialized RAG assistant for Maharashtra Government Resolutions (GRs) and tenders.

## Engineering Responsibilities

- Architected the FastAPI backend, RAG retrieval pipeline, and Sentence-BERT embedding workflow over 100K+ PDFs.
- Indexed **1,037,086 vectors** in Qdrant, targeting **2–3 second** relevant-context retrieval.
- Implemented frontend chat logic and UI adjustments supporting **bilingual Marathi and English querying**.
- Executed structured verification and testing focused on domain answer correctness and hallucination guardrails.

## Key Engineering Decision

We deliberately chose **domain-restricted retrieval** instead of letting the model fall back on general pretraining knowledge. When an indexed document cannot support a claim, abstaining clearly is far safer than guessing policy details.

## What I Would Improve Next

- Integrate lexical BM25 fusion directly alongside dense vectors for exact GR numbers and tender codes.
- Build a public, anonymized evaluation rubric for tracking Marathi retrieval recall over time.
