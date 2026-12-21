---
id: "art-hybrid-retrieval-eval"
title: "Preventing Hallucinations in Retrieval-Augmented Generation"
subtitle: "Practical engineering guardrails across hybrid retrieval, structured citations, and dual-judge evaluation."
slug: "preventing-hallucinations-in-rag"
type: "article"
status: "published"
featured: false
date: "2026-12-12"
updated: "2026-12-12"
category: "LLM Engineering"
categorySlug: "llm-engineering"
tags: ["RAG", "Hallucination", "BM25", "FAISS", "Evaluation"]
collection: "production-rag-systems"
summary: "A practical breakdown of where hallucinations enter RAG systems and how dense + sparse fusion, chunk-level citations, and automated judges mitigate them."
directAnswer: "Hallucinations in RAG usually come from either weak retrieval (wrong or missing context) or ungrounded generation. Fix both by combining dense vector search with lexical BM25 fusion, enforcing chunk-level citations, adding explicit abstention rules, and scoring outputs with structured LLM-as-judge checks."
keyTakeaways:
  - "Separate retrieval failures from generation failures before changing prompts."
  - "Reciprocal Rank Fusion (RRF) between dense embeddings and Rank-BM25 closes exact-keyword blind spots."
  - "Pydantic-validated judge schemas turn subjective quality reviews into trackable metrics."
coverImage: "/images/project-rag-qa.svg"
coverAlt: "Hybrid dense and lexical retrieval pipeline diagram"
references:
  - title: "LLM-Eval & RAG Document Q&A portfolio documentation"
    url: "https://github.com/shreecloudai"
---

## Where do RAG hallucinations actually start?

Teams often treat hallucination as purely a prompt-engineering problem. In practice, unsupported answers usually emerge from one of three places:

1. **Retrieval miss** — the right document exists, but dense similarity missed an exact ID, acronym, or rare legal phrase.
2. **Context overload** — too many loosely related chunks drown out the single paragraph containing the answer.
3. **Unconstrained synthesis** — the prompt encourages helpfulness even when evidence is weak or contradictory.

## Why hybrid retrieval helps immediately

In **RAG Document Q&A**, pairing FAISS dense vector search with **Rank-BM25** lexical retrieval solves a classic failure mode: semantic vectors understand paraphrases well, while BM25 catches exact identifiers, error codes, and proper nouns reliably.

Fusing both rankings with Reciprocal Rank Fusion (RRF) stays simple to implement and easy to explain:

```python
def reciprocal_rank_fusion(rank_lists: list[list[str]], k: int = 60) -> list[tuple[str, float]]:
    scores: dict[str, float] = {}
    for ranking in rank_lists:
        for rank, doc_id in enumerate(ranking, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores.items(), key=lambda item: item[1], reverse=True)
```

## Pairing generation with structured evaluation

Once chunk-level citations are in place, you still need a repeatable way to catch regressions when you swap embedding models, chunk sizes, or prompts. In **LLM-Eval**, comparing two independent judges (Claude and GPT) against Pydantic structured schemas across factuality, coherence, and toxicity surfaced disagreements early instead of hiding them behind a single score.

## Honest limitation

Automated judges reduce manual review effort, but they are not ground truth. Keep a small, curated set of domain-verified test questions and review edge cases directly when stakes are high.
