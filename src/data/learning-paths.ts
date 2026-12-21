export interface LearningPathLesson {
  id: string;
  title: string;
  href: string;
  kind: "article" | "note" | "research" | "playground" | "case-study" | "external";
  duration: string;
}

export interface LearningPathChapter {
  title: string;
  lessons: LearningPathLesson[];
}

export interface LearningPath {
  slug: string;
  title: string;
  subtitle: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedHours: string;
  accentHex: string;
  prerequisites: string[];
  objectives: string[];
  chapters: LearningPathChapter[];
  exercises: string[];
  externalRef: { label: string; url: string };
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    slug: "python-from-scratch",
    title: "Python from Scratch",
    subtitle: "Core language fluency for ML scripts, data pipelines, and FastAPI services.",
    difficulty: "Beginner",
    estimatedHours: "6–10 hrs",
    accentHex: "#CDE5D5",
    prerequisites: ["No prior programming required", "Basic terminal navigation"],
    objectives: [
      "Write clean typed Python functions and data structures",
      "Use virtual environments, package tooling, and local verification checks",
      "Transition smoothly into NumPy, Pandas, and FastAPI backends",
    ],
    chapters: [
      {
        title: "1. Foundations & Tooling",
        lessons: [
          { id: "py-ext-1", title: "Official Python 3 Tutorial", href: "https://docs.python.org/3/tutorial/", kind: "external", duration: "Self-paced" },
          { id: "py-note-1", title: "Useful Local Verification One-Liners", href: "/notes/useful-local-verification-one-liners", kind: "note", duration: "2 min" },
        ],
      },
      {
        title: "2. Building Reliable Python APIs",
        lessons: [
          { id: "py-note-2", title: "Schema-First LLM Judges with Pydantic", href: "/notes/schema-first-llm-judges", kind: "note", duration: "3 min" },
          { id: "py-note-3", title: "Keep Demo Mode Strictly Off Staging", href: "/notes/keep-demo-mode-off-staging", kind: "note", duration: "3 min" },
        ],
      },
    ],
    exercises: [
      "Write a typed Python script that reads a CSV and computes column summary statistics.",
      "Wrap a simple RRF scoring function with Pydantic input validation.",
    ],
    externalRef: { label: "Python 3 Tutorial", url: "https://docs.python.org/3/tutorial/" },
  },
  {
    slug: "mathematics-for-ai",
    title: "Mathematics for AI",
    subtitle: "Linear algebra, gradients, similarity metrics, and probability built visually.",
    difficulty: "Beginner",
    estimatedHours: "8–12 hrs",
    accentHex: "#D8C7ED",
    prerequisites: ["High-school algebra", "Curiosity about how models update weights"],
    objectives: [
      "Build geometric intuition for dot products, norms, and cosine similarity",
      "Understand how gradient descent minimizes loss functions",
      "Interpret Gaussian and Softmax probability distributions",
    ],
    chapters: [
      {
        title: "1. Vectors & Similarity",
        lessons: [
          { id: "math-pg-1", title: "Cosine Similarity Playground", href: "/playgrounds/cosine-similarity", kind: "playground", duration: "Interactive" },
          { id: "math-pg-2", title: "Vector Embeddings 2D Space", href: "/playgrounds/vector-embeddings", kind: "playground", duration: "Interactive" },
          { id: "math-note-1", title: "Reciprocal Rank Fusion Cheat Sheet", href: "/notes/reciprocal-rank-fusion-cheat-sheet", kind: "note", duration: "3 min" },
        ],
      },
      {
        title: "2. Optimization & Probability",
        lessons: [
          { id: "math-pg-3", title: "Gradient Descent Playground", href: "/playgrounds/gradient-descent", kind: "playground", duration: "Interactive" },
          { id: "math-pg-4", title: "Probability Distributions Lab", href: "/playgrounds/probability-distributions", kind: "playground", duration: "Interactive" },
        ],
      },
    ],
    exercises: [
      "Find two non-zero vectors whose cosine similarity is 0 and verify with the playground.",
      "Test learning rates 0.05, 0.4, and 0.95 in Gradient Descent to observe oscillation.",
    ],
    externalRef: { label: "MIT OpenCourseWare — Linear Algebra", url: "https://ocw.mit.edu/" },
  },
  {
    slug: "machine-learning-fundamentals",
    title: "Machine Learning Fundamentals",
    subtitle: "Regression, clustering, neural forward passes, and production quantization.",
    difficulty: "Intermediate",
    estimatedHours: "10–14 hrs",
    accentHex: "#C8DFEE",
    prerequisites: ["Basic Python", "Basic vectors & derivatives"],
    objectives: [
      "Understand linear regression, K-means clustering, and neural forward passes",
      "Evaluate classifiers beyond raw aggregate accuracy",
      "Apply INT8 quantization safely with canary checks",
    ],
    chapters: [
      {
        title: "1. Classical ML Intuition",
        lessons: [
          { id: "ml-pg-1", title: "Linear Regression Interactive Fit", href: "/playgrounds/linear-regression", kind: "playground", duration: "Interactive" },
          { id: "ml-pg-2", title: "K-Means Clustering Visualizer", href: "/playgrounds/k-means-clustering", kind: "playground", duration: "Interactive" },
        ],
      },
      {
        title: "2. Neural Networks & Serving",
        lessons: [
          { id: "ml-pg-3", title: "Neural Network Forward Pass", href: "/playgrounds/neural-network-forward-pass", kind: "playground", duration: "Interactive" },
          { id: "ml-art-1", title: "Quantized NLP Classifiers (<50ms)", href: "/articles/quantized-nlp-classifiers-latency-budget", kind: "article", duration: "4 min" },
          { id: "ml-note-1", title: "Post-Quantization Checklist", href: "/notes/post-quantization-verification-checklist", kind: "note", duration: "2 min" },
        ],
      },
    ],
    exercises: [
      "Drag a point far from the trend line in Linear Regression and record how MSE changes.",
      "Compare ReLU vs Sigmoid outputs for negative inputs in the Neural Network playground.",
    ],
    externalRef: { label: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course" },
  },
  {
    slug: "llm-engineering",
    title: "LLM Engineering",
    subtitle: "Tokenization, attention mechanics, structured outputs, and dual-judge evaluation.",
    difficulty: "Intermediate",
    estimatedHours: "8–12 hrs",
    accentHex: "#F4DD86",
    prerequisites: ["Python fluency", "ML fundamentals"],
    objectives: [
      "Inspect how text splits into tokens before entering a transformer",
      "Understand scaled dot-product attention weights via softmax",
      "Design repeatable LLM-as-judge pipelines using Pydantic schemas",
    ],
    chapters: [
      {
        title: "1. Transformer Mechanics",
        lessons: [
          { id: "llm-pg-1", title: "Tokenisation Playground", href: "/playgrounds/tokenisation", kind: "playground", duration: "Interactive" },
          { id: "llm-pg-2", title: "Transformer Attention Lab", href: "/playgrounds/transformer-attention", kind: "playground", duration: "Interactive" },
        ],
      },
      {
        title: "2. Evaluation & Reliability",
        lessons: [
          { id: "llm-res-1", title: "Dual AI-Judge Evaluation Report", href: "/research/evaluating-llm-pipelines-dual-judge", kind: "research", duration: "6 min" },
          { id: "llm-note-1", title: "Schema-First LLM Judges", href: "/notes/schema-first-llm-judges", kind: "note", duration: "3 min" },
        ],
      },
    ],
    exercises: [
      "Compare how temperature 0.2 vs 2.0 changes attention sharpness.",
      "Draft a Pydantic rubric with factuality, coherence, and abstained fields.",
    ],
    externalRef: { label: "Hugging Face Learn", url: "https://huggingface.co/learn" },
  },
  {
    slug: "building-rag-applications",
    title: "Building RAG Applications",
    subtitle: "Chunking, hybrid retrieval, Marathi PDF pitfalls, and hallucination guardrails.",
    difficulty: "Intermediate",
    estimatedHours: "8–10 hrs",
    accentHex: "#F2C9AA",
    prerequisites: ["Python & APIs", "Vector similarity basics"],
    objectives: [
      "Architect domain-restricted retrieval over large PDF collections",
      "Fuse dense vectors and BM25 lexical search with Reciprocal Rank Fusion",
      "Prevent unsupported answers with strict abstention rules",
    ],
    chapters: [
      {
        title: "1. Retrieval Architecture",
        lessons: [
          { id: "rag-art-1", title: "Building Multilingual RAG for Gov Docs", href: "/articles/building-multilingual-rag-government-documents", kind: "article", duration: "7 min" },
          { id: "rag-pg-1", title: "RAG Pipeline Simulator", href: "/playgrounds/rag-pipeline", kind: "playground", duration: "Interactive" },
          { id: "rag-art-2", title: "Preventing Hallucinations in RAG", href: "/articles/preventing-hallucinations-in-rag", kind: "article", duration: "5 min" },
        ],
      },
      {
        title: "2. Real-World Case Study & Notes",
        lessons: [
          { id: "rag-cs-1", title: "GRGPT Case Study (1M+ Vectors)", href: "/case-studies/grgpt-multilingual-rag-architecture", kind: "case-study", duration: "4 min" },
          { id: "rag-note-1", title: "Marathi PDF Extraction Gotchas", href: "/notes/marathi-pdf-extraction-gotchas", kind: "note", duration: "3 min" },
          { id: "rag-res-1", title: "Multilingual RAG Working Paper", href: "/research/multilingual-rag-gov-documents", kind: "research", duration: "6 min" },
        ],
      },
    ],
    exercises: [
      "Test how changing the RRF constant k in the RAG playground shifts fused top results.",
      "List three failure modes specific to scanned bilingual PDFs before embedding.",
    ],
    externalRef: { label: "Dive into Deep Learning (d2l.ai)", url: "https://d2l.ai/" },
  },
  {
    slug: "software-engineering-fundamentals",
    title: "Software Engineering Fundamentals",
    subtitle: "Execution-first workflows, safe staging hygiene, and practical system architecture.",
    difficulty: "Intermediate",
    estimatedHours: "6–8 hrs",
    accentHex: "#CDE5D5",
    prerequisites: ["Git & CLI basics", "Building small web or CLI apps"],
    objectives: [
      "Apply risk-based verification instead of redundant build loops",
      "Isolate local demo environments from staging and production",
      "Ship maintainable TypeScript, Next.js, and FastAPI systems",
    ],
    chapters: [
      {
        title: "1. Workflows & Safety",
        lessons: [
          { id: "se-art-1", title: "Execution-First AI Coding Workflows", href: "/articles/execution-first-ai-coding-workflows", kind: "article", duration: "5 min" },
          { id: "se-note-1", title: "Keep Demo Mode Off Staging", href: "/notes/keep-demo-mode-off-staging", kind: "note", duration: "2 min" },
          { id: "se-note-2", title: "Useful Local Verification One-Liners", href: "/notes/useful-local-verification-one-liners", kind: "note", duration: "2 min" },
        ],
      },
    ],
    exercises: [
      "Classify five typical PRs into Fast, Build, or Production verification modes.",
      "Audit one local repo to verify demo credentials cannot leak into production builds.",
    ],
    externalRef: { label: "roadmap.sh Developer Roadmaps", url: "https://roadmap.sh/" },
  },
];
