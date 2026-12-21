---
id: "res-cpu-inference-notes"
title: "Practical Inference Optimization on Constrained Compute"
subtitle: "A research summary comparing quantization, graph runtimes, and serving trade-offs for smaller teams."
slug: "practical-inference-optimization-constrained-compute"
type: "research"
status: "published"
featured: false
date: "2026-12-03"
updated: "2026-12-03"
category: "Research"
categorySlug: "research"
tags: ["ONNX", "vLLM", "Quantization", "CPU Inference", "MLOps"]
collection: "building-practical-ai"
summary: "Notes comparing ONNX Runtime INT8 quantization, feature caching, and vLLM serving when operating under tight compute and latency constraints."
coverImage: "/images/project-distilbert.svg"
coverAlt: "Quantization and runtime optimization study cover"
research:
  kind: "research-summary"
  statusLabel: "Research Summary · Preprint"
  authors: ["Pranav Jadhav"]
  abstract: "Not every deployed model requires a dedicated GPU cluster. This summary consolidates practical lessons from deploying quantized encoder models (DistilBERT via ONNX Runtime INT8) alongside high-throughput serving engines (vLLM with PagedAttention), highlighting where caching, batching, and container hygiene matter more than raw parameter count."
  keywords: ["ONNX Runtime", "INT8 Quantization", "vLLM", "PagedAttention", "CPU Deployment"]
  limitations: "Summarizes engineering notes across heterogeneous workloads rather than a controlled hardware benchmark suite. Not peer-reviewed."
  version: "v0.9"
---

## Overview

Teams frequently over-provision GPUs for classification and routing workloads that quantized encoder models can handle in tens of milliseconds on modest hardware.

## Key Comparisons

| Approach | Best Fit | Main Trade-off |
| --- | --- | --- |
| Raw PyTorch | Research & rapid debugging | Larger memory footprint and higher median latency |
| ONNX Runtime (INT8) | Production encoder classifiers (`42ms p50` in DistilBERT MLOps) | Slight accuracy verification overhead post-quantization |
| vLLM (PagedAttention) | High-throughput open-weight LLM serving | Requires GPU memory planning and tuned batch limits |

## Takeaway

Measure where latency actually lives first. In production APIs, feature preprocessing, serialization, and uncached lookups often rival model forward-pass time.
