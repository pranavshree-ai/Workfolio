---
id: "note-pydantic-judges"
title: "Schema-First LLM Judges Beat Regex"
slug: "schema-first-llm-judges"
type: "note"
status: "published"
date: "2026-12-02"
updated: "2026-12-02"
category: "LLM Engineering"
categorySlug: "llm-engineering"
tags: ["Pydantic", "LLMOps", "Evaluation"]
noteColor: "peach"
noteMaturity: "budding"
summary: "Enforcing typed Pydantic schemas on evaluator outputs keeps CI regression pipelines debuggable."
---

If an LLM-as-judge prompt returns free-form prose, your evaluation pipeline turns into fragile regex maintenance. Defining a small typed schema (`factuality`, `coherence`, `rationale`, `abstained`) lets you log straight to DuckDB or MLflow and flag disagreements cleanly.
