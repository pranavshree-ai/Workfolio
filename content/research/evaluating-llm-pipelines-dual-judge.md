---
id: "res-dual-judge-eval"
title: "Dual AI-Judge Evaluation for Production LLM Pipelines"
subtitle: "Technical report on pairing Claude and GPT evaluators with Pydantic structured schemas and drift telemetry."
slug: "evaluating-llm-pipelines-dual-judge"
type: "research"
status: "published"
featured: true
date: "2026-12-10"
updated: "2026-12-14"
category: "Research"
categorySlug: "research"
tags: ["LLMOps", "LLM-as-Judge", "Evaluation", "Evidently AI", "MLflow"]
collection: "llmops-and-evaluation"
summary: "A technical report summarizing the LLM-Eval dual-judge pipeline, structured rubric scoring, 94% inter-rater agreement observation, and inherent evaluator limitations."
coverImage: "/images/project-llmeval.png"
coverAlt: "LLM-Eval dual AI-judge observability report cover"
research:
  kind: "technical-report"
  statusLabel: "Technical Report · Working Paper"
  authors: ["Pranav Jadhav"]
  abstract: "Shipping LLM applications without repeatable evaluation turns every prompt or model update into guesswork. This technical report describes LLM-Eval, a dual AI-judge evaluation pipeline comparing Claude and GPT evaluators using Pydantic structured output schemas across factuality, coherence, and toxicity. On internal evaluation runs, the dual-judge setup recorded 94% inter-rater agreement alongside <50ms p50 local serving/scoring overhead and drift telemetry powered by Evidently AI, MLflow, and DuckDB."
  keywords: ["LLMOps", "Dual Judge", "Pydantic", "Evidently AI", "MLflow", "Evaluation"]
  researchQuestion: "How does pairing two independent LLM judges with strict structured schemas improve evaluation reliability over single-judge scoring?"
  methodology: "Configured Claude and GPT evaluator prompts returning Pydantic-validated rubric outputs across three axes (factuality, coherence, toxicity). Logged runs in MLflow, monitored distribution shifts with Evidently AI, and aggregated analytical traces in DuckDB."
  limitations: "Automated judges share blind spots and potential stylistic bias toward verbose outputs. Internal inter-rater agreement does not substitute for human domain audits. Not peer-reviewed."
  codeUrl: "https://github.com/shreecloudai"
  version: "v1.0"
  pdfUrl: "/papers/evaluating-llm-pipelines-dual-judge.pdf"
  citationKey: "jadhav2026llmeval"
references:
  - title: "Evidently AI — LLM Evaluation Documentation"
    url: "https://docs.evidentlyai.com/"
  - title: "MLflow Documentation — Model Registry & Tracking"
    url: "https://mlflow.org/docs/latest/index.html"
---

## Why a single judge is risky

Using a single LLM to grade another LLM's output simplifies automation, yet hides systematic bias: models often favor their own phrasing style, penalize concise answers, or fail quietly when grading edge-case facts.

## Pipeline Architecture

In **LLM-Eval**, each candidate response is evaluated against a structured rubric enforced by Pydantic schemas:

1. **Dual independent judges** — Claude and GPT score the same response without seeing each other's rationale.
2. **Disagreement flagging** — diverging scores surface high-risk samples for manual inspection instead of averaging noise away.
3. **Telemetry & drift** — Evidently AI, MLflow, and DuckDB track evaluation distributions across versions.

## Recorded Observations

- Dual-judge runs recorded **94% inter-rater agreement** across internal scoring batches.
- Local scoring and inference routing layers operated under a **<50ms p50** latency budget.
- Schema-enforced JSON eliminated brittle regex parsing in downstream analytics.

## Limitations

- LLM judges cannot guarantee factual truth in specialized domains without grounded source documents.
- Dual-judge API evaluation multiplies token cost; reserve it for CI regression suites and sampled production traffic rather than every synchronous user request.
- This report is an **unpublished technical report**, not peer-reviewed research.
