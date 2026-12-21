export interface GlossaryEntry {
  term: string;
  slug: string;
  category: string;
  definition: string;
  formula?: string;
  relatedHref?: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  { term: "Embedding", slug: "embedding", category: "RAG & NLP", definition: "A dense numeric vector representation of text, images, or entities where semantic similarity maps to geometric closeness.", relatedHref: "/playgrounds/vector-embeddings" },
  { term: "Cosine Similarity", slug: "cosine-similarity", category: "Mathematics", definition: "Measures the cosine of the angle between two non-zero vectors, focusing on direction rather than magnitude (range -1 to 1).", formula: "cos(θ) = (A · B) / (‖A‖ ‖B‖)", relatedHref: "/playgrounds/cosine-similarity" },
  { term: "Dot Product", slug: "dot-product", category: "Mathematics", definition: "Sum of element-wise products of two equal-length vectors; measures alignment scaled by both magnitudes.", formula: "A · B = Σ aᵢbᵢ" },
  { term: "Euclidean Distance", slug: "euclidean-distance", category: "Mathematics", definition: "Straight-line L2 distance between two points in vector space.", formula: "d(A,B) = √(Σ (aᵢ - bᵢ)²)" },
  { term: "Gradient Descent", slug: "gradient-descent", category: "Optimization", definition: "Iterative optimization algorithm that adjusts parameters opposite the gradient of the loss function.", formula: "θ ← θ − η ∇L(θ)", relatedHref: "/playgrounds/gradient-descent" },
  { term: "Learning Rate", slug: "learning-rate", category: "Optimization", definition: "Step-size hyperparameter (η) controlling how aggressively weights change during each gradient update." },
  { term: "Overfitting", slug: "overfitting", category: "Machine Learning", definition: "When a model memorizes noise and specifics of the training set, hurting generalization on unseen data." },
  { term: "Bias-Variance Trade-off", slug: "bias-variance-trade-off", category: "Machine Learning", definition: "Balancing underfitting error from overly rigid assumptions (bias) against sensitivity to training noise (variance)." },
  { term: "Tokenization", slug: "tokenization", category: "NLP & LLMs", definition: "Splitting raw text into discrete units (words, subwords, or characters) mapped to integer IDs for model input.", relatedHref: "/playgrounds/tokenisation" },
  { term: "Self-Attention", slug: "self-attention", category: "Transformers", definition: "Mechanism letting each token weigh the relevance of every other token in the sequence via Query, Key, and Value projections.", formula: "softmax(QKᵀ / √dₖ) V", relatedHref: "/playgrounds/transformer-attention" },
  { term: "Softmax", slug: "softmax", category: "Mathematics", definition: "Converts a vector of arbitrary real-valued logits into a normalized probability distribution summing to 1.", formula: "σ(z)ᵢ = e^(zᵢ) / Σ e^(zⱼ)" },
  { term: "RAG (Retrieval-Augmented Generation)", slug: "rag", category: "LLM Engineering", definition: "Grounds an LLM by fetching relevant passages from an external index at query time and supplying them in context.", relatedHref: "/playgrounds/rag-pipeline" },
  { term: "Hybrid Search", slug: "hybrid-search", category: "RAG Systems", definition: "Combines dense semantic vector search with sparse lexical search (e.g., BM25) to capture both meaning and exact terms.", relatedHref: "/articles/preventing-hallucinations-in-rag" },
  { term: "Reciprocal Rank Fusion (RRF)", slug: "rrf", category: "RAG Systems", definition: "Merges multiple ranked lists by summing 1 / (k + rank) without requiring score normalization across retrievers.", formula: "RRF(d) = Σ 1 / (k + rankᵣ(d))", relatedHref: "/notes/reciprocal-rank-fusion-cheat-sheet" },
  { term: "Vector Database", slug: "vector-database", category: "Infrastructure", definition: "Storage and ANN indexing engine (such as Qdrant or FAISS) optimized for fast nearest-neighbor similarity lookup." },
  { term: "Chunking", slug: "chunking", category: "RAG Systems", definition: "Splitting long source documents into smaller, semantically coherent passages with preserved metadata prior to embedding." },
  { term: "Quantization (INT8)", slug: "quantization", category: "MLOps", definition: "Reducing numeric precision of weights/activations (e.g., FP32 → INT8) to shrink memory usage and speed up inference.", relatedHref: "/articles/quantized-nlp-classifiers-latency-budget" },
  { term: "LoRA", slug: "lora", category: "Fine-Tuning", definition: "Low-Rank Adaptation freezes pretrained weights and trains small rank-decomposed adapter matrices for efficient fine-tuning." },
  { term: "LLM-as-Judge", slug: "llm-as-judge", category: "LLMOps", definition: "Using one or more rubric-guided language models with structured schemas to score generated outputs for factuality and coherence.", relatedHref: "/research/evaluating-llm-pipelines-dual-judge" },
  { term: "Canary Deployment", slug: "canary-deployment", category: "MLOps", definition: "Gradually routing a small slice of live traffic to a new model version to catch regressions before full rollout." },
];
