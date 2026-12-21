---
id: "note-gradient-descent"
title: "Gradient Descent & Learning Rate Intuition"
slug: "gradient-descent-learning-rate-intuition"
type: "note"
status: "published"
date: "2026-12-19"
updated: "2026-12-19"
category: "Machine Learning"
categorySlug: "machine-learning"
tags: ["Optimization", "Math", "Training"]
noteColor: "blue"
noteMaturity: "evergreen"
summary: "How step size η controls convergence, oscillation, and divergence during model training."
---

Gradient descent updates parameters opposite the local slope of the loss function:

```text
θ ← θ − η · ∇L(θ)
```

- Too small `η`: safe but painfully slow progress.
- Well-tuned `η`: steady drop toward the minimum.
- Too large `η`: overshoots back and forth or diverges entirely.

Test it live in the [Gradient Descent Playground](/playgrounds/gradient-descent).
