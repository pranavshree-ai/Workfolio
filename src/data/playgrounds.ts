export type PlaygroundSlug =
  | "cosine-similarity"
  | "gradient-descent"
  | "linear-regression"
  | "vector-embeddings"
  | "k-means-clustering"
  | "neural-network-forward-pass"
  | "tokenisation"
  | "rag-pipeline"
  | "transformer-attention"
  | "probability-distributions";

export interface PlaygroundDef {
  slug: PlaygroundSlug;
  title: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  summary: string;
  formula: string;
  practicalExample: string;
  accentHex: string;
  relatedHref?: string;
}

export const PLAYGROUNDS: PlaygroundDef[] = [
  {
    slug: "cosine-similarity",
    title: "Cosine Similarity",
    category: "Mathematics",
    difficulty: "Beginner",
    summary: "Drag angles and magnitudes of two 2D vectors to see why cosine similarity cares about direction, not length.",
    formula: "cos(θ) = (A · B) / (‖A‖ ‖B‖)",
    practicalExample: "Comparing query and document embeddings in Qdrant or FAISS regardless of paragraph length.",
    accentHex: "#D8C7ED",
    relatedHref: "/notes/reciprocal-rank-fusion-cheat-sheet",
  },
  {
    slug: "gradient-descent",
    title: "Gradient Descent",
    category: "Optimization",
    difficulty: "Beginner",
    summary: "Adjust learning rate and starting position on f(x) = x² to observe convergence, slow crawl, or oscillation.",
    formula: "x_{t+1} = x_t − η · ∇f(x_t)",
    practicalExample: "Choosing stable learning rates while fine-tuning DistilBERT or LoRA adapters.",
    accentHex: "#C8DFEE",
    relatedHref: "/paths/mathematics-for-ai",
  },
  {
    slug: "linear-regression",
    title: "Linear Regression",
    category: "Machine Learning",
    difficulty: "Beginner",
    summary: "Shift an outlier point and watch ordinary least squares recompute slope, intercept, and MSE in real time.",
    formula: "ŷ = m·x + b,  MSE = (1/n) Σ (yᵢ − ŷᵢ)²",
    practicalExample: "Seeing why squared error makes linear regression sensitive to extreme outliers.",
    accentHex: "#CDE5D5",
    relatedHref: "/paths/machine-learning-fundamentals",
  },
  {
    slug: "vector-embeddings",
    title: "Vector Embeddings Space",
    category: "RAG Systems",
    difficulty: "Beginner",
    summary: "Explore a simplified 2D semantic map where related queries sit closer to matching document clusters.",
    formula: "d_cos(q, d) = 1 − cos(q, d)",
    practicalExample: "Why Sentence-BERT places paraphrases near each other even when exact keywords differ.",
    accentHex: "#F4DD86",
    relatedHref: "/articles/building-multilingual-rag-government-documents",
  },
  {
    slug: "k-means-clustering",
    title: "K-Means Clustering",
    category: "Machine Learning",
    difficulty: "Intermediate",
    summary: "Step through cluster assignment and centroid updates iteratively while tracking inertia.",
    formula: "J = Σ min_c ‖xᵢ − μ_c‖²",
    practicalExample: "Grouping unlabeled user queries or document topics for corpus exploration.",
    accentHex: "#C8DFEE",
    relatedHref: "/paths/machine-learning-fundamentals",
  },
  {
    slug: "neural-network-forward-pass",
    title: "Neural Network Forward Pass",
    category: "Deep Learning",
    difficulty: "Intermediate",
    summary: "Tune inputs, weights, and ReLU vs Sigmoid activations on a 2→2→1 network.",
    formula: "h = σ(Wx + b)",
    practicalExample: "Observing dead ReLU outputs on negative sums versus smooth sigmoid saturation.",
    accentHex: "#F2C9AA",
    relatedHref: "/articles/quantized-nlp-classifiers-latency-budget",
  },
  {
    slug: "tokenisation",
    title: "Tokenisation Visualizer",
    category: "LLM Engineering",
    difficulty: "Beginner",
    summary: "Type any sentence to inspect an educational subword-style token split and approximate token count.",
    formula: "text → [t₁, t₂, …, tₙ] → IDs",
    practicalExample: "Estimating context-window usage and spotting why numbers/symbols split into extra tokens.",
    accentHex: "#F4DD86",
    relatedHref: "/paths/llm-engineering",
  },
  {
    slug: "rag-pipeline",
    title: "RAG Pipeline & RRF Simulator",
    category: "RAG Systems",
    difficulty: "Intermediate",
    summary: "Adjust the Reciprocal Rank Fusion constant k to see how dense vector and BM25 lexical rankings merge.",
    formula: "RRF(d) = Σ 1 / (k + rank_r(d))",
    practicalExample: "Fusing Qdrant/FAISS dense retrieval with Rank-BM25 in hybrid document Q&A.",
    accentHex: "#F4DD86",
    relatedHref: "/articles/preventing-hallucinations-in-rag",
  },
  {
    slug: "transformer-attention",
    title: "Transformer Self-Attention",
    category: "Deep Learning",
    difficulty: "Advanced",
    summary: "Adjust softmax temperature and query alignment to visualize how attention weights sharpen or flatten.",
    formula: "α = softmax(q · kᵀ / (√d · T))",
    practicalExample: "Low temperature focuses tightly on the highest-scoring token; high temperature spreads weight evenly.",
    accentHex: "#D8C7ED",
    relatedHref: "/paths/llm-engineering",
  },
  {
    slug: "probability-distributions",
    title: "Probability Distributions",
    category: "Mathematics",
    difficulty: "Beginner",
    summary: "Control Gaussian mean (μ) and standard deviation (σ) to visualize peak height and spread.",
    formula: "p(x) = (1 / (σ√2π)) · exp(−½((x−μ)/σ)²)",
    practicalExample: "Monitoring feature drift or prediction-score distributions in Evidently AI.",
    accentHex: "#CDE5D5",
    relatedHref: "/paths/mathematics-for-ai",
  },
];
