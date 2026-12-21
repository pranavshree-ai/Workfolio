import fs from "node:fs";
import path from "node:path";

const notesDir = path.join(process.cwd(), "content", "notes");
const dataDir = path.join(process.cwd(), "content", "data");
fs.mkdirSync(notesDir, { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });

const notes = [
  ["what-is-artificial-intelligence", "What Is Artificial Intelligence?", "Artificial Intelligence", "lavender", "AI combines rule-based reasoning, statistical learning, and optimization to perform tasks such as perception, retrieval, planning, and language generation.", "Refers to both classical symbolic methods and modern deep learning systems. Reference: https://cs229.stanford.edu/"],
  ["supervised-vs-unsupervised-learning", "Supervised vs. Unsupervised Learning", "Machine Learning", "blue", "Supervised learning maps labeled inputs to targets (regression/classification). Unsupervised learning discovers structure (clustering/dimensionality reduction) without labels.", "Example: DistilBERT sentiment classification (supervised) vs. K-Means topic grouping (unsupervised). Reference: https://developers.google.com/machine-learning/crash-course"],
  ["understanding-vectors", "Understanding Vectors for ML", "Mathematics", "lavender", "A vector is an ordered list of numbers representing magnitude and direction, or features/embeddings of an item in R^n.", "Example: [0.2, -0.5, 0.8] encodes three numeric coordinates. Reference: https://ocw.mit.edu/"],
  ["dot-product-basics", "Dot Product Intuition", "Mathematics", "lavender", "The dot product multiplies matching elements and sums them: A dot B = sum(a_i * b_i). Positive values indicate alignment; zero indicates orthogonality.", "Used inside linear layers and attention similarity scoring."],
  ["loss-functions-overview", "Loss Functions Overview", "Machine Learning", "blue", "Loss functions quantify prediction error during training: MSE for regression, cross-entropy for classification.", "Lower training loss is only useful if validation loss drops alongside it."],
  ["overfitting-and-underfitting", "Overfitting vs. Underfitting", "Machine Learning", "mint", "Underfitting happens when a model is too simple to capture signal. Overfitting happens when it memorizes training noise and generalizes poorly.", "Mitigate with regularization, more data, early stopping, and clean validation splits."],
  ["linear-regression-intuition", "Linear Regression Intuition", "Machine Learning", "blue", "Models a linear relationship y_hat = w*x + b by minimizing mean squared error (MSE).", "Interactive lab: /playgrounds/linear-regression"],
  ["logistic-regression-basics", "Logistic Regression & Sigmoid", "Machine Learning", "blue", "Passes a linear score through sigmoid(z) = 1 / (1 + e^-z) to output calibrated binary probabilities between 0 and 1.", "Despite its name, logistic regression is a classification algorithm."],
  ["activation-functions-relu-sigmoid", "Activation Functions: ReLU vs Sigmoid", "Deep Learning", "peach", "Non-linear activations let stacked neural layers learn curved boundaries. ReLU(x)=max(0,x) avoids saturation for positive inputs; Sigmoid squashes into (0,1).", "Interactive lab: /playgrounds/neural-network-forward-pass"],
  ["backpropagation-chain-rule", "Backpropagation & Chain Rule", "Deep Learning", "peach", "Applies the calculus chain rule backward from loss to every weight so gradient descent knows how each parameter affected error.", "Reference: https://d2l.ai/"],
  ["tokenisation-subwords", "Subword Tokenisation (BPE Intuition)", "LLM Engineering", "yellow", "Modern LLMs keep frequent words intact and break rare words or numbers into reusable subword pieces mapped to vocabulary IDs.", "Interactive lab: /playgrounds/tokenisation"],
  ["transformer-architecture-notes", "Transformer Architecture Summary", "Deep Learning", "lavender", "Replaces sequential recurrence with parallel self-attention blocks, layer normalization, residual connections, and feed-forward layers.", "Reference: https://arxiv.org/abs/1706.03762"],
  ["positional-encoding-basics", "Positional Encoding Basics", "Deep Learning", "lavender", "Because self-attention treats tokens as an unordered set, positional encodings inject sequence order information (sinusoidal or RoPE).", "Without positional info, word order disappears inside attention dot products."],
  ["large-language-models-overview", "How Large Language Models Generate Text", "LLM Engineering", "yellow", "Autoregressive LLMs predict next-token probability distributions step by step, controlled by sampling parameters like temperature and top-p.", "Lower temperature sharpens high-probability choices; higher increases diversity."],
  ["hybrid-search-dense-sparse", "Hybrid Search: Dense + Sparse", "RAG Systems", "yellow", "Combines semantic vector search (Sentence-BERT) with lexical BM25 keyword matching to catch both paraphrases and exact document IDs.", "Related: /articles/preventing-hallucinations-in-rag"],
  ["vector-databases-hnsw", "Vector Databases & HNSW Indexing", "RAG Systems", "yellow", "Approximate Nearest Neighbor graphs like HNSW trade negligible recall loss for millisecond lookups across millions of embeddings.", "Reference: https://qdrant.tech/documentation/"],
  ["fine-tuning-vs-rag", "When to Use RAG vs. Fine-Tuning", "LLM Engineering", "mint", "Use RAG for fresh, citable, rapidly changing facts. Use fine-tuning (or LoRA) to adapt style, schema compliance, or domain behavior.", "Most production apps combine prompting + RAG before fine-tuning."],
  ["vector-embeddings-explained", "Vector Embeddings in Practice", "Data Science", "peach", "Embedding models compress text into fixed-length numeric arrays where semantically similar passages cluster close together.", "Interactive lab: /playgrounds/vector-embeddings"],
];

let created = 0;
for (const [slug, title, category, color, summary, body] of notes) {
  const fp = path.join(notesDir, `${slug}.md`);
  if (!fs.existsSync(fp)) {
    const catSlug = category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const md = `---\nid: "note-${slug}"\ntitle: "${title}"\nslug: "${slug}"\ntype: "note"\nstatus: "draft"\ndate: "2026-12-21"\nupdated: "2026-12-21"\ncategory: "${category}"\ncategorySlug: "${catSlug}"\ntags: ["${category}", "Draft"]\nnoteColor: "${color}"\nnoteMaturity: "seed"\nsummary: "${summary}"\n---\n\n${summary}\n\n## Practical Note\n\n${body}\n\n> Draft prepared for owner editorial review prior to publishing.\n`;
    fs.writeFileSync(fp, md, "utf8");
    created++;
  }
}

console.log(`Created ${created} draft educational notes.`);
