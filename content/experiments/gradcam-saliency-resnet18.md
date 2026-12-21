---
id: "exp-vision-gradcam"
title: "Grad-CAM Saliency Inspection for ResNet-18 Image Classifiers"
subtitle: "Using visual attribution maps to catch shortcut learning before shipping transfer-learning vision models."
slug: "gradcam-saliency-resnet18"
type: "experiment"
status: "published"
featured: false
date: "2026-11-28"
updated: "2026-11-28"
category: "Machine Learning"
categorySlug: "machine-learning"
tags: ["Computer Vision", "PyTorch", "Grad-CAM", "MLflow"]
summary: "A short experiment pairing a fine-tuned ResNet-18 classifier (93.7% test accuracy) with Grad-CAM saliency overlays and MLflow artifact tracking."
coverImage: "/images/project-vision.svg"
coverAlt: "Vision Classifier Grad-CAM saliency diagram"
---

## Why inspect saliency maps?

High test accuracy (`93.7%` on our fine-tuned ResNet-18 split) does not guarantee a classifier is looking at the right object. Background cues, watermarks, or lighting bias frequently inflate benchmark numbers.

## Workflow

- Trained a PyTorch transfer-learning ResNet-18 model with MLflow experiment tracking and AWS S3 artifact storage.
- Generated **Grad-CAM** heatmaps on misclassified and borderline validation images.
- Served predictions via a lightweight FastAPI endpoint.

## Takeaway

Reviewing even twenty misclassified Grad-CAM overlays reveals dataset leakage and framing issues much faster than staring at aggregate accuracy curves.
