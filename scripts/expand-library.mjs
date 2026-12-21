import fs from "node:fs";
import path from "node:path";

const articlesDir = path.join(process.cwd(), "content", "articles");
const dataDir = path.join(process.cwd(), "content", "data");
fs.mkdirSync(articlesDir, { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });

const articleDrafts = [
  ["python-fundamentals-for-ai-engineers", "Python Fundamentals for AI Engineers", "Python", "Beginner", "Core Python patterns—typing, iterators, virtual environments, and Pydantic schemas—that make ML code maintainable.", "https://docs.python.org/3/tutorial/"],
  ["numpy-and-vector-mathematics", "NumPy and Vector Mathematics", "Mathematics", "Beginner", "Shapes, broadcasting, dot products, norms, and matrix multiplication built cleanly with vectorized NumPy arrays.", "https://numpy.org/doc/stable/"],
  ["understanding-gradient-descent-visually", "Understanding Gradient Descent Visually", "Machine Learning", "Beginner", "Step-by-step intuition for derivatives, learning rates, loss landscapes, and why overshooting happens.", "https://developers.google.com/machine-learning/crash-course"],
  ["practical-introduction-to-machine-learning", "A Practical Introduction to Machine Learning", "Machine Learning", "Beginner", "From framing a prediction task to splitting datasets honestly, choosing baselines, and evaluating beyond accuracy.", "https://scikit-learn.org/stable/user_guide.html"],
  ["neural-networks-from-first-principles", "Neural Networks from First Principles", "Deep Learning", "Intermediate", "Weights, biases, non-linear activations, forward passes, loss functions, and backpropagation via the chain rule.", "https://d2l.ai/"],
  ["understanding-transformer-architecture", "Understanding Transformer Architecture", "Deep Learning", "Intermediate", "How embeddings, positional encoding, scaled dot-product self-attention, and feed-forward blocks work together.", "https://arxiv.org/abs/1706.03762"],
  ["how-vector-embeddings-work", "How Vector Embeddings Work", "RAG Systems", "Beginner", "Mapping text into dense semantic geometry, choosing distance metrics, and evaluating retrieval quality.", "https://huggingface.co/learn"],
  ["building-a-rag-pipeline-from-scratch", "Building a RAG Pipeline from Scratch", "RAG Systems", "Intermediate", "Document parsing, metadata-preserving chunking, dense indexing, citation grounding, and explicit refusal guardrails.", "https://arxiv.org/abs/2005.11401"],
  ["hybrid-search-and-reciprocal-rank-fusion", "Hybrid Search and Reciprocal Rank Fusion", "RAG Systems", "Intermediate", "Combining dense vector embeddings with sparse BM25 lexical search using rank-based RRF fusion.", "https://qdrant.tech/documentation/"],
  ["evaluating-llm-applications", "Evaluating LLM Applications", "LLMOps", "Intermediate", "Structuring offline golden sets, rubric-based LLM judges, inter-rater agreement, and regression checks.", "https://docs.evidentlyai.com/"],
  ["production-architecture-for-ai-applications", "Production Architecture for AI Applications", "System Design", "Advanced", "API gateways, caching, async ingestion, latency budgets, canary rollouts, observability, and cost guardrails.", "https://dataintensive.net/"],
];

let artCreated = 0;
for (const [slug, title, category, difficulty, summary, refUrl] of articleDrafts) {
  const fp = path.join(articlesDir, `${slug}.md`);
  if (!fs.existsSync(fp)) {
    const catSlug = category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const md = `---
id: "art-draft-${slug}"
title: "${title}"
subtitle: "${summary}"
slug: "${slug}"
type: "article"
status: "draft"
featured: false
date: "2026-12-21"
updated: "2026-12-21"
category: "${category}"
categorySlug: "${catSlug}"
tags: ["${category}", "${difficulty}", "Draft"]
summary: "${summary}"
directAnswer: "${summary}"
keyTakeaways:
  - "Clear mental model before reaching for heavy frameworks."
  - "Always validate assumptions on real examples and honest splits."
references:
  - title: "Primary reference documentation"
    url: "${refUrl}"
---

> **Status: Draft outline.** Kept unpublished in Work Studio until owner review and expansion.

## Learning Objectives
- Understand the core concepts behind **${title}**.
- Connect theory to practical engineering constraints and trade-offs.

## Core Explanation
${summary}

## Practical Example & Checklist
- Start with the simplest reproducible baseline before optimizing.
- Verify inputs, edge cases, and failure modes explicitly.

## Reference
- [${refUrl}](${refUrl})
`;
    fs.writeFileSync(fp, md, "utf8");
    artCreated++;
  }
}

const extraResources = [
  ["numpy-docs", "NumPy Documentation", "NumPy", "https://numpy.org/doc/stable/", "Official reference for N-dimensional arrays, broadcasting, and linear algebra.", "Documentation", "Beginner", "Free", "Mathematics"],
  ["pandas-docs", "Pandas Documentation", "Pandas", "https://pandas.pydata.org/docs/", "DataFrames, indexing, joins, reshaping, and tabular data workflows.", "Documentation", "Beginner", "Free", "Data Science"],
  ["scikit-learn-guide", "scikit-learn User Guide", "scikit-learn", "https://scikit-learn.org/stable/user_guide.html", "Comprehensive guide to classical ML algorithms, pipelines, and evaluation metrics.", "Documentation", "Beginner", "Free", "Machine Learning"],
  ["pytorch-tutorials", "PyTorch Tutorials", "PyTorch / Meta", "https://pytorch.org/tutorials/", "Official hands-on tutorials for tensors, autograd, neural networks, and deployment.", "Course", "Intermediate", "Free", "Deep Learning"],
  ["fastapi-docs", "FastAPI Documentation", "FastAPI", "https://fastapi.tiangolo.com/", "Typed, async Python API framework with automatic OpenAPI docs and Pydantic validation.", "Documentation", "Beginner", "Free", "Python"],
  ["pydantic-docs", "Pydantic Documentation", "Pydantic", "https://docs.pydantic.dev/", "Runtime data validation and structured schema generation in Python.", "Documentation", "Beginner", "Free", "Python"],
  ["docker-docs", "Docker Get Started Guide", "Docker", "https://docs.docker.com/get-started/", "Container fundamentals, Dockerfiles, multi-stage builds, and Docker Compose.", "Documentation", "Beginner", "Free", "MLOps"],
  ["postgresql-docs", "PostgreSQL Official Docs", "PostgreSQL", "https://www.postgresql.org/docs/", "Authoritative manual for SQL, indexing, full-text search, transactions, and RLS.", "Documentation", "Intermediate", "Free", "System Design"],
  ["nextjs-docs", "Next.js App Router Docs", "Vercel / Next.js", "https://nextjs.org/docs", "Server Components, static generation, route handlers, caching, and metadata.", "Documentation", "Intermediate", "Free", "Software Engineering"],
  ["typescript-handbook", "The TypeScript Handbook", "Microsoft", "https://www.typescriptlang.org/docs/handbook/intro.html", "Strict typing, generics, narrowing, and maintainable TypeScript architecture.", "Documentation", "Beginner", "Free", "Software Engineering"],
  ["tailwind-docs", "Tailwind CSS Documentation", "Tailwind Labs", "https://tailwindcss.com/docs", "Utility-first styling, responsive layouts, and design token configuration.", "Documentation", "Beginner", "Free", "Software Engineering"],
  ["stanford-cs231n", "CS231n: Deep Learning for Computer Vision", "Stanford University", "https://cs231n.github.io/", "Visual lecture notes on CNNs, backpropagation, optimization, and vision architectures.", "Course", "Intermediate", "Free", "Deep Learning"],
  ["stanford-cs224n", "CS224n: NLP with Deep Learning", "Stanford University", "https://web.stanford.edu/class/cs224n/", "Core course covering word vectors, RNNs, attention, transformers, and LLMs.", "Course", "Advanced", "Free", "LLM Engineering"],
  ["mit-18-06", "MIT 18.06: Linear Algebra", "MIT OpenCourseWare", "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/", "Gilbert Strang's classic lectures on matrices, eigenvalues, SVD, and orthogonality.", "Course", "Intermediate", "Free", "Mathematics"],
  ["karpathy-nn-zero", "Neural Networks: Zero to Hero", "Andrej Karpathy", "https://karpathy.ai/zero-to-hero.html", "Build micrograd, language models, and GPT from scratch in plain Python and PyTorch.", "Course", "Intermediate", "Free", "Deep Learning"],
  ["mlflow-docs", "MLflow Documentation", "MLflow", "https://mlflow.org/docs/latest/index.html", "Experiment tracking, model registry, artifact logging, and evaluation workflows.", "Documentation", "Intermediate", "Free", "MLOps"],
  ["dvc-docs", "DVC Documentation", "Iterative / DVC", "https://dvc.org/doc", "Git-compatible data and ML pipeline versioning for reproducible experiments.", "Documentation", "Intermediate", "Free", "MLOps"],
  ["wandb-docs", "Weights & Biases Docs", "Weights & Biases", "https://docs.wandb.ai/", "Training telemetry, hyperparameter sweeps, and experiment visualization.", "Documentation", "Intermediate", "Free", "MLOps"],
  ["faiss-wiki", "FAISS Documentation", "Meta AI", "https://github.com/facebookresearch/faiss/wiki", "Dense similarity search, IVF, PQ, and HNSW indexing at scale.", "Documentation", "Advanced", "Free", "RAG Systems"],
  ["langchain-docs", "LangChain Python Docs", "LangChain", "https://python.langchain.com/docs/introduction/", "Composable chains, retrievers, structured output parsing, and agent patterns.", "Documentation", "Intermediate", "Free", "LLM Engineering"],
  ["hf-transformers", "Hugging Face Transformers Docs", "Hugging Face", "https://huggingface.co/docs/transformers/index", "Model loading, tokenization, fine-tuning, quantization, and inference pipelines.", "Documentation", "Intermediate", "Free", "LLM Engineering"],
  ["hf-peft", "Hugging Face PEFT Docs", "Hugging Face", "https://huggingface.co/docs/peft/index", "Parameter-efficient fine-tuning including LoRA, QLoRA, and prefix tuning.", "Documentation", "Advanced", "Free", "LLMOps"],
  ["sentence-transformers", "Sentence Transformers Docs", "UKPLab / HF", "https://www.sbert.net/", "Training and using bi-encoder and cross-encoder embedding models for retrieval.", "Documentation", "Intermediate", "Free", "RAG Systems"],
  ["duckdb-docs", "DuckDB Documentation", "DuckDB Foundation", "https://duckdb.org/docs/", "Fast embedded analytical SQL engine for local Parquet, CSV, and evaluation logs.", "Documentation", "Beginner", "Free", "Data Science"],
  ["supabase-docs", "Supabase Documentation", "Supabase", "https://supabase.com/docs", "PostgreSQL hosting, Row-Level Security, pgvector, Auth, and Storage buckets.", "Documentation", "Intermediate", "Free", "System Design"],
  ["vercel-docs", "Vercel Documentation", "Vercel", "https://vercel.com/docs", "Deployments, previews, edge caching, environment variables, and cron schedules.", "Documentation", "Beginner", "Free", "System Design"],
  ["github-actions", "GitHub Actions Documentation", "GitHub", "https://docs.github.com/en/actions", "Automated CI/CD testing, linting, container builds, and release pipelines.", "Documentation", "Beginner", "Free", "Software Engineering"],
  ["nginx-docs", "Nginx Documentation", "F5 / Nginx", "https://nginx.org/en/docs/", "Reverse proxying, load balancing, TLS termination, and canary traffic routing.", "Documentation", "Intermediate", "Free", "System Design"],
  ["owasp-top-10", "OWASP Top 10", "OWASP Foundation", "https://owasp.org/www-project-top-ten/", "Standard awareness guide for critical web application security risks.", "Documentation", "Intermediate", "Free", "Software Engineering"],
  ["web-dev-vitals", "Core Web Vitals (web.dev)", "Google", "https://web.dev/articles/vitals", "Authoritative guide to LCP, INP, and CLS measurement and optimization.", "Documentation", "Beginner", "Free", "Software Engineering"],
  ["playwright-docs", "Playwright Documentation", "Microsoft", "https://playwright.dev/docs/intro", "End-to-end automated browser testing across Chromium, WebKit, and Firefox.", "Documentation", "Beginner", "Free", "Software Engineering"],
  ["schema-org", "Schema.org Vocabulary", "Schema.org", "https://schema.org/", "Structured data types for Person, Article, TechArticle, ScholarlyArticle, and BreadcrumbList.", "Documentation", "Intermediate", "Free", "System Design"],
];

const resourcesFile = path.join(dataDir, "resources.json");
const existing = fs.existsSync(resourcesFile) ? JSON.parse(fs.readFileSync(resourcesFile, "utf8")) : [];
const map = new Map(existing.map((r) => [r.id, r]));
for (const [id, title, provider, url, description, resourceType, difficulty, cost, topic] of extraResources) {
  if (!map.has(id)) {
    map.set(id, { id, title, provider, url, description, resourceType, difficulty, cost, topic, lastVerified: "2026-12-21" });
  }
}
const merged = Array.from(map.values());
fs.writeFileSync(resourcesFile, JSON.stringify(merged, null, 2), "utf8");

console.log(`Created ${artCreated} draft articles. Curated resources total: ${merged.length}`);
