---
id: "art-multilingual-rag-gov"
title: "Building a Multilingual RAG System for Government Documents"
subtitle: "Architecture notes, indexing decisions, and hallucination guardrails from building GRGPT over 100K+ Maharashtra GR and tender PDFs."
slug: "building-multilingual-rag-government-documents"
type: "article"
status: "published"
featured: true
date: "2026-12-18"
updated: "2026-12-19"
category: "LLM Engineering"
categorySlug: "llm-engineering"
tags: ["RAG", "Qdrant", "Sentence-BERT", "Marathi NLP", "Production ML"]
collection: "production-rag-systems"
summary: "How we structured a domain-restricted RAG pipeline over 100K+ government resolution and tender PDFs in Qdrant (1,037,086 indexed vectors) with bilingual Marathi and English querying."
directAnswer: "A production RAG system for government documents should combine domain-restricted retrieval over a persistent vector database (like Qdrant), clean chunking with metadata retention, strict grounding prompts that refuse unsupported claims, and structured verification before shipping bilingual query support."
keyTakeaways:
  - "Government PDFs fail naive chunking because clauses, dates, and reference numbers lose meaning when split arbitrarily."
  - "Indexing 1,037,086 Sentence-BERT vector chunks in Qdrant supported 2–3 second relevant-context retrieval."
  - "Bilingual Marathi and English queries require careful verification so cross-lingual paraphrases do not invent policy rules."
  - "Domain restriction and explicit refusal behavior matter more than fluent phrasing in public-sector search."
coverImage: "/images/project-grgpt.png"
coverAlt: "GRGPT architecture diagram and vector retrieval interface"
aiDisclosure: "Drafted from verified engineering notes on GRGPT at Fourise Software Solutions. Reviewed and edited manually."
references:
  - title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., 2020)"
    url: "https://arxiv.org/abs/2005.11401"
  - title: "Qdrant Vector Search Documentation"
    url: "https://qdrant.tech/documentation/"
faqs:
  - question: "Why use domain-restricted RAG instead of a general LLM for government resolutions?"
    answer: "General models cannot reliably recall specific resolution numbers, tender deadlines, or state-level policy amendments. Domain-restricted RAG constrains generation to retrieved source chunks and refuses out-of-scope questions."
  - question: "What vector database scale was used in GRGPT?"
    answer: "The production Qdrant cluster indexed 1,037,086 vector chunks extracted from 100K+ Maharashtra Government Resolution and tender PDFs, retrieving relevant context in 2–3 seconds."
---

## Why do government document corpora break standard RAG tutorials?

Most introductory RAG guides assume clean, English-only Markdown files or short help-center pages. Government Resolutions (GRs) and tenders look nothing like that. In practice, you run into long multi-page PDFs, mixed Marathi and English terminology, formal clause hierarchies, scanned attachments, and reference codes that look nearly identical across different years.

While leading engineering on **GRGPT** during my AI/ML internship at Fourise Software Solutions, the goal was straightforward to state and demanding to execute: build a ChatGPT-style assistant that answers questions over **100K+ Maharashtra Government Resolution and tender PDFs** without inventing rules that do not exist in the source text.

## Core architecture at a glance

| Layer | Design Choice | Engineering Rationale |
| --- | --- | --- |
| Corpus Ingestion | Batch PDF parsing & deduplication | Keeps noisy headers/footers out of embeddings |
| Embeddings | Sentence-BERT embeddings | Practical balance of semantic recall and serving cost |
| Vector Store | Qdrant (`1,037,086` chunks) | Fast HNSW retrieval with structured metadata filtering |
| Retrieval Budget | `2–3s` context lookup | Acceptable interactive latency across 1M+ chunks |
| API & UI | FastAPI backend + React chat UI | Supports bilingual Marathi and English querying |
| Guardrails | Domain-restricted grounding | Refuses answers not supported by retrieved context |

## Designing chunking and metadata retention

When you index more than a million chunks, retrieval quality is mostly won or lost **before** the query hits the LLM. Splitting text purely by token count cuts off the resolution date from the policy clause it governs.

Key practices that mattered in practice:

1. **Preserve document identity in payload metadata** — resolution identifiers, departments, and source links should travel with every chunk so answers remain auditable.
2. **Deduplicate before embedding** — repeated boilerplate disclaimers across thousands of PDFs waste vector capacity and crowd out the top-`k` results.
3. **Keep retrieval inspectable** — being able to read the exact retrieved chunk makes debugging bad answers vastly faster than tweaking system prompts blindly.

```python
# Conceptual Qdrant retrieval filter structure
query_payload = {
    "collection_name": "gov_resolutions",
    "query_vector": embed(user_query),
    "limit": 8,
    "with_payload": True,
    "score_threshold": 0.35,
}
```

## Preventing hallucinations through domain restriction

Fluency is a trap in policy retrieval. A model that smoothly blends two similar circulars produces a more dangerous error than a model that simply says "I cannot find this in the indexed resolutions."

Three guardrails worked together:

- **Strict context binding**: instruct the generator to answer only from retrieved passages and cite which chunk supports each claim.
- **Explicit abstention path**: treat low similarity scores or missing evidence as a valid "not found" outcome rather than forcing an answer.
- **Structured verification**: run repeatable checks on bilingual Marathi and English prompts covering dates, eligibility rules, and out-of-scope questions.

## Limitations and honest trade-offs

This architecture works well for grounded lookup, but it is not magic:

- Poor OCR on older scanned PDFs still degrades recall before any embedding model sees the text.
- Dense embeddings alone can miss exact tender IDs or numeric codes — combining semantic retrieval with lexical matching (such as BM25 via Reciprocal Rank Fusion) is an important complement.
- Keeping the index fresh requires continuous ingestion hygiene as new circulars supersede old ones.

> The highest-leverage improvement in production RAG is rarely a newer prompt trick. It is cleaner source chunks, honest abstention thresholds, and fast inspection of what retrieval actually returned.
