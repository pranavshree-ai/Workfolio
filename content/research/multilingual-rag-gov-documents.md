---
id: "res-multilingual-rag-gov"
title: "Multilingual RAG for Government Documents: Architectural Notes from GRGPT"
subtitle: "Working paper documenting indexing, retrieval latency, and grounding constraints over 100K+ Maharashtra GR and tender PDFs."
slug: "multilingual-rag-gov-documents"
type: "research"
status: "published"
featured: true
date: "2026-12-15"
updated: "2026-12-18"
category: "Research"
categorySlug: "research"
tags: ["RAG", "Qdrant", "Marathi NLP", "Working Paper", "Public Sector"]
collection: "production-rag-systems"
summary: "A working paper documenting the retrieval architecture, chunking lessons, and bilingual query guardrails developed while building GRGPT over 1,037,086 Qdrant vectors."
coverImage: "/images/project-grgpt.png"
coverAlt: "GRGPT vector retrieval system cover"
research:
  kind: "working-paper"
  statusLabel: "Working Paper · Not peer-reviewed"
  authors: ["Pranav Jadhav"]
  abstract: "Public-sector document repositories combine long tabular layouts, scanned PDFs, and bilingual Marathi-English phrasing. This working paper documents the engineering architecture behind GRGPT, a domain-restricted Retrieval-Augmented Generation (RAG) assistant built over 100K+ Maharashtra Government Resolution and tender PDFs indexed across 1,037,086 vector chunks in Qdrant using Sentence-BERT embeddings. It records practical retrieval latency targets (2–3 seconds), grounding guardrails aimed at curbing hallucinations, and key failure modes observed when querying across Marathi and English."
  keywords: ["RAG", "Qdrant", "Sentence-BERT", "Government Resolutions", "Bilingual Retrieval", "Marathi"]
  researchQuestion: "How can a domain-restricted RAG pipeline maintain 2–3 second retrieval latency and grounded answers across 1M+ bilingual government document chunks?"
  methodology: "Iterative systems engineering over an internal corpus of 100K+ Maharashtra GR and tender PDFs during an AI/ML internship at Fourise Software Solutions. Components included batch ingestion, deduplication, Sentence-BERT embedding generation, Qdrant vector indexing (1,037,086 chunks), FastAPI serving, and structured manual verification across Marathi and English queries."
  limitations: "This is an unpublished engineering working paper, not a peer-reviewed academic study. Private government corpora and internal test logs are not publicly released. Formal recall@k ablation tables across multiple embedding models remain future work."
  codeUrl: "https://github.com/shreecloudai"
  version: "v1.0"
  pdfUrl: "/papers/multilingual-rag-gov-documents.pdf"
  citationKey: "jadhav2026grgpt"
references:
  - title: "Lewis, P. et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks."
    url: "https://arxiv.org/abs/2005.11401"
  - title: "Qdrant Documentation — HNSW Indexing and Filtering."
    url: "https://qdrant.tech/documentation/"
---

## Problem Statement

Government Resolutions (GRs) and public tenders carry strict legal and procedural meaning. Unlike consumer FAQ corpora, they mix Marathi and English terminology, reference prior resolution numbers, and frequently arrive as scanned or unevenly formatted PDFs.

## Methodology

During my Data Analytics (AI/ML) internship at Fourise Software Solutions Pvt. Ltd., we designed **GRGPT** as a domain-restricted RAG assistant rather than an open-ended chatbot. The pipeline centered on four stages:

1. **Ingestion & Deduplication** — extract text from 100K+ Maharashtra GR and tender PDFs while retaining source identifiers and metadata.
2. **Dense Vector Indexing** — encode chunks with Sentence-BERT and upsert **1,037,086 vectors** into Qdrant.
3. **Interactive Retrieval** — target **2–3 second** relevant-context lookup over the million-vector index via FastAPI.
4. **Grounded Generation & Verification** — restrict responses to retrieved context and test bilingual Marathi and English phrasing systematically.

## Recorded Observations

- **Domain restriction changes user trust**: clear refusal when evidence is absent is preferable to plausible-sounding synthesis.
- **Metadata is non-negotiable**: resolution numbers, issue dates, and document boundaries must survive chunking so reviewers can verify outputs.
- **Latency vs. chunk density**: balancing `top_k` retrieval depth against prompt context length kept end-to-end querying responsive for interactive use.

## Limitations

This working paper documents a real engineering build honestly:

- It is **not peer-reviewed** and carries no DOI or journal attribution.
- Controlled ablation studies comparing multiple multilingual embedding checkpoints and hybrid BM25 weights on a public Marathi GR benchmark remain planned work.
- Private client/government PDFs are excluded from public code links.

## Conclusion

Building dependable public-sector RAG is primarily an indexing, metadata, and verification discipline. Grounding guardrails and inspectable retrieval logs provide more reliability than prompt wording alone.
