---
id: "note-onnx-checklist"
title: "Post-Quantization Verification Checklist"
slug: "post-quantization-verification-checklist"
type: "note"
status: "published"
date: "2026-12-14"
updated: "2026-12-14"
category: "Machine Learning"
categorySlug: "machine-learning"
tags: ["ONNX", "Quantization", "MLOps"]
noteColor: "blue"
noteMaturity: "evergreen"
summary: "Four quick checks before promoting an INT8 ONNX model behind an Nginx canary."
---

Before shifting traffic to a quantized model:

1. Compare macro-F1 and per-class recall on borderline examples, not just aggregate accuracy.
2. Measure `p50` **and** `p99` latency under realistic concurrency.
3. Verify output probability calibration if downstream thresholds depend on confidence scores.
4. Keep the previous FP32 artifact addressable for one-step canary rollback.
