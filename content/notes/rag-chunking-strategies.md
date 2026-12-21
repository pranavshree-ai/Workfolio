---
id: "note-chunking-strategies"
title: "RAG Chunking Strategies Compared"
slug: "rag-chunking-strategies"
type: "note"
status: "published"
date: "2026-12-15"
updated: "2026-12-15"
category: "LLM Engineering"
categorySlug: "llm-engineering"
tags: ["RAG", "Chunking", "Qdrant"]
noteColor: "yellow"
noteMaturity: "evergreen"
summary: "Comparing fixed-window, recursive, and structure-aware chunking for real-world PDFs."
---

| Strategy | Strength | Weakness |
| --- | --- | --- |
| Fixed token window | Simple & fast | Cuts mid-sentence or mid-clause |
| Recursive separator | Respects paragraphs | Struggles with complex tables |
| Structure-aware | Keeps headings/IDs intact | Needs cleaner parsing upfront |

For government PDFs in **GRGPT**, keeping document metadata (circular ID, date) attached to every chunk mattered more than tuning overlap size alone.
