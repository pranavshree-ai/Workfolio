export interface LearningTopicDef {
  slug: string;
  name: string;
  description: string;
  bgHex: string;
  matchSlugs: string[];
  kind: "brain" | "chart" | "layers" | "code" | "spark" | "database" | "grid" | "sigma" | "terminal" | "network" | "cpu" | "gauge";
  fallbackHref: string;
}

export const LEARNING_TOPICS: LearningTopicDef[] = [
  { slug: "artificial-intelligence", name: "Artificial Intelligence", description: "Agents, reasoning loops, and grounded AI systems.", bgHex: "#D8C7ED", matchSlugs: ["artificial-intelligence", "multi-agent", "ai-agents"], kind: "brain", fallbackHref: "/topics/artificial-intelligence" },
  { slug: "machine-learning", name: "Machine Learning", description: "Regression, clustering, classification, and intuition.", bgHex: "#C8DFEE", matchSlugs: ["machine-learning", "computer-vision", "grad-cam"], kind: "chart", fallbackHref: "/topics/machine-learning" },
  { slug: "deep-learning", name: "Deep Learning", description: "Neural layers, activations, and attention mechanics.", bgHex: "#F2C9AA", matchSlugs: ["pytorch", "computer-vision", "transformers"], kind: "layers", fallbackHref: "/playgrounds/neural-network-forward-pass" },
  { slug: "python", name: "Python", description: "Typed scripts, Pydantic schemas, and FastAPI backends.", bgHex: "#CDE5D5", matchSlugs: ["python", "pydantic", "cli"], kind: "code", fallbackHref: "/paths/python-from-scratch" },
  { slug: "llm-engineering", name: "LLM Engineering", description: "Tokenization, attention, prompts, and dual-judge eval.", bgHex: "#F4DD86", matchSlugs: ["llm-engineering", "llmops", "evaluation"], kind: "spark", fallbackHref: "/topics/llm-engineering" },
  { slug: "rag-systems", name: "RAG Systems", description: "Chunking, hybrid BM25 + dense search, and citations.", bgHex: "#F4DD86", matchSlugs: ["rag", "qdrant", "bm25", "faiss"], kind: "database", fallbackHref: "/paths/building-rag-applications" },
  { slug: "data-science", name: "Data Science", description: "PDF extraction, corpora hygiene, and evaluation sets.", bgHex: "#F2C9AA", matchSlugs: ["data-science", "pdf", "ocr", "marathi-nlp"], kind: "grid", fallbackHref: "/topics/data-science" },
  { slug: "mathematics", name: "Mathematics", description: "Vectors, cosine similarity, gradients, and probability.", bgHex: "#D8C7ED", matchSlugs: ["math", "search"], kind: "sigma", fallbackHref: "/paths/mathematics-for-ai" },
  { slug: "software-engineering", name: "Software Engineering", description: "Execution-first workflows, testing, and clean APIs.", bgHex: "#CDE5D5", matchSlugs: ["software-engineering", "swiftcode", "workflows"], kind: "terminal", fallbackHref: "/topics/software-engineering" },
  { slug: "system-design", name: "System Design", description: "Staging isolation, pipelines, caching, and reliability.", bgHex: "#C8DFEE", matchSlugs: ["security", "deployment", "redis"], kind: "network", fallbackHref: "/library" },
  { slug: "mlops", name: "MLOps", description: "ONNX quantization, model registries, and canary rollouts.", bgHex: "#C8DFEE", matchSlugs: ["mlops", "onnx", "quantization", "distilbert"], kind: "cpu", fallbackHref: "/topics/mlops" },
  { slug: "llmops", name: "LLMOps", description: "Drift telemetry, structured judges, and latency budgets.", bgHex: "#F4DD86", matchSlugs: ["llmops", "evidently-ai", "mlflow", "evaluation"], kind: "gauge", fallbackHref: "/topics/llmops" },
];
