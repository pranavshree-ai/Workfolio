---
id: "exp-multi-agent-rubric"
title: "Planner → Writer → Critic Multi-Agent Loop with SSE Streaming"
subtitle: "Experimenting with structured Pydantic schemas and rubric-driven retries for reliable content pipelines."
slug: "planner-writer-critic-agent-loop"
type: "experiment"
status: "published"
featured: false
date: "2026-12-11"
updated: "2026-12-11"
category: "Artificial Intelligence"
categorySlug: "artificial-intelligence"
tags: ["Multi-Agent", "LangChain", "Pydantic", "SSE"]
collection: "ai-coding-workflows"
summary: "Notes from prototyping the Agentic Content Suite: splitting drafting into Planner, Writer, and Critic steps with real-time SSE token streaming and bounded retries."
coverImage: "/images/project-agentic.svg"
coverAlt: "Planner Writer Critic multi-agent workflow diagram"
---

## Hypothesis

Splitting long-form generation into explicit **Planner → Writer → Critic** stages with Pydantic-validated rubrics produces more consistent structure than a single monolithic prompt.

## Setup

- Orchestration: LangChain + Anthropic Claude API
- Output validation: Pydantic structured schemas
- Streaming UX: Server-Sent Events (SSE) so users see progress instead of staring at a spinner
- Retry policy: bounded retries triggered when critic rubric scores fall below threshold

## Observations

- Breaking out planning reduced structural drift across multi-section outputs.
- **Main risk**: unbounded critic loops can multiply token spend and latency rapidly. Always cap retries explicitly and expose intermediate states to the user.
- In portfolio workflows, this architecture contributed to a recorded **75% reduction in manual authoring time**.
