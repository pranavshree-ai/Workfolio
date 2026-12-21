export const SITE_CONFIG = {
  name: "Work by Pranav Jadhav",
  shortName: "Work",
  tagline: "Ideas worth documenting.",
  description:
    "The personal knowledge base, research journal, and engineering publication of Pranav Jadhav — covering RAG systems, LLMOps, machine learning, software engineering, and technical notes.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://work.pranavjadhav.in",
  parentPortfolioUrl:
    process.env.NEXT_PUBLIC_PARENT_PORTFOLIO_URL || "https://pranavjadhav.in",
  locale: "en_IN",
  author: {
    name: "Pranav Jadhav",
    role: "Production ML & LLMOps Engineer",
    location: "Pune, India",
    email: "pranav.shree96@gmail.com",
    bio: "I work at the intersection of machine learning and production engineering — building systems that retrieve, reason, evaluate, optimize, and deploy. Currently Data Analytics Intern (AI/ML) at Fourise Software Solutions and pursuing an MCA at DY Patil Technical Campus, Talsande.",
    photo: "/images/pranav-about.png",
    github: "https://github.com/shreecloudai",
    linkedin: "https://www.linkedin.com/in/pranav-jadhav-mlops",
    huggingface: "https://huggingface.co/shreecloud",
    sameAs: [
      "https://pranavjadhav.in",
      "https://github.com/shreecloudai",
      "https://www.linkedin.com/in/pranav-jadhav-mlops",
      "https://huggingface.co/shreecloud",
    ],
    education: [
      {
        degree: "Master of Computer Applications (MCA)",
        institution: "DY Patil Technical Campus, Talsande",
        period: "Jun 2025 – Mar 2027 (Expected)",
      },
      {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Shivaji University, Kolhapur",
        period: "May 2023 – May 2025",
      },
    ],
    experience: {
      role: "Data Analytics Intern – AI/ML",
      company: "Fourise Software Solutions Pvt. Ltd.",
      location: "Pune",
      period: "Jul 2026 – Present",
      summary:
        "Led engineering on GRGPT, a domain-restricted RAG assistant over 100K+ Maharashtra Government Resolution and tender PDFs indexed across 1,037,086 Qdrant vectors.",
    },
  },
  isPreview:
    process.env.VERCEL_ENV === "preview" ||
    process.env.NEXT_PUBLIC_NOINDEX === "true",
} as const;

export const KNOWLEDGE_CATEGORIES = [
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    description: "Applied AI systems, multi-agent workflows, and grounded reasoning.",
    color: "lavender",
    bgHex: "#D8C7ED",
    rotation: "-1.6deg",
  },
  {
    slug: "machine-learning",
    name: "Machine Learning",
    description: "Model training, transformers, quantization, and inference pipelines.",
    color: "blue",
    bgHex: "#C8DFEE",
    rotation: "1.2deg",
  },
  {
    slug: "llm-engineering",
    name: "LLM Engineering",
    description: "Hybrid RAG, retrieval evaluation, dual-judge scoring, and guardrails.",
    color: "yellow",
    bgHex: "#F4DD86",
    rotation: "-0.8deg",
  },
  {
    slug: "software-engineering",
    name: "Software Engineering",
    description: "Execution-first workflows, API architecture, containers, and reliability.",
    color: "mint",
    bgHex: "#CDE5D5",
    rotation: "1.4deg",
  },
  {
    slug: "data-science",
    name: "Data Science",
    description: "Document ingestion, embedding corpora, analytics, and evaluation sets.",
    color: "peach",
    bgHex: "#F2C9AA",
    rotation: "-1.2deg",
  },
  {
    slug: "product-building",
    name: "Product Building",
    description: "Shipping practical AI applications under real cost and hardware limits.",
    color: "yellow",
    bgHex: "#F4DD86",
    rotation: "1.1deg",
  },
  {
    slug: "research",
    name: "Research",
    description: "Working papers, literature notes, technical reports, and methodology.",
    color: "lavender",
    bgHex: "#D8C7ED",
    rotation: "-1.4deg",
  },
  {
    slug: "personal-notes",
    name: "Personal Notes",
    description: "Evergreen concepts, quick discoveries, commands, and work-in-progress ideas.",
    color: "mint",
    bgHex: "#CDE5D5",
    rotation: "0.9deg",
  },
] as const;

export const BUILDING_PROJECTS = [
  {
    id: "grgpt",
    name: "GRGPT",
    status: "Production / Internship Lead",
    category: "Production RAG",
    summary:
      "Domain-restricted RAG assistant over 100K+ Maharashtra Government Resolution and tender PDFs in Qdrant (1,037,086 indexed vectors) with bilingual Marathi and English querying.",
    decision:
      "Chose domain-restricted retrieval with Sentence-BERT embeddings and strict grounding prompts to curb hallucination across high-stakes policy documents.",
    challenge:
      "Retrieving relevant context reliably in 2–3 seconds across dense, scanned, and bilingual government PDFs.",
    link: "https://github.com/shreecloudai",
    caseStudySlug: "grgpt-multilingual-rag-architecture",
    accent: "#9B482C",
    year: "2026",
  },
  {
    id: "llm-eval",
    name: "LLM-Eval",
    status: "Open Source",
    category: "LLMOps",
    summary:
      "Dual AI-judge evaluation pipeline comparing Claude and GPT judges across factuality, coherence, and toxicity with Pydantic structured schemas.",
    decision:
      "Used dual independent judges with structured rubric outputs rather than single-model vibes to measure inter-rater agreement (94%).",
    challenge:
      "Keeping evaluation latency low (<50ms p50 for local scoring/routing) while tracking drift with Evidently AI and MLflow.",
    link: "https://github.com/shreecloudai",
    accent: "#242420",
    year: "2026",
  },
  {
    id: "swiftcode",
    name: "SwiftCode",
    status: "v1.2.0 · MIT",
    category: "AI Developer Tooling",
    summary:
      "Execution-first coding workflow ruleset for AI coding agents designed to cut unnecessary repo scanning and redundant verification loops.",
    decision:
      "Zero-dependency local rules and CLI with adaptive execution modes instead of adding background daemons, embeddings, or extra LLM calls.",
    challenge:
      "Balancing minimal context gathering with risk-aware verification so speed never compromises correctness.",
    link: "https://github.com/pranavshree-ai/SwiftCode",
    articleSlug: "execution-first-ai-coding-workflows",
    accent: "#9B482C",
    year: "2026",
  },
  {
    id: "workstudio-ai",
    name: "WorkStudio AI",
    status: "In Development",
    category: "AI Product",
    summary:
      "Multi-component AI workspace architecture combining Dockerized services, database migrations, and sample workflows for practical productivity.",
    decision:
      "Kept local Windows setup scripts and reproducible container configurations explicit so experiments remain repeatable.",
    challenge:
      "Managing configuration hygiene and service boundaries cleanly across local and containerized deployments.",
    link: "https://github.com/shreecloudai",
    accent: "#696960",
    year: "2026",
  },
  {
    id: "overxi",
    name: "OverXI",
    status: "Private Beta",
    category: "Full-Stack App",
    summary:
      "Full-stack Next.js application with account-based inventory, staged zero-cost private beta setup, and isolated integration testing.",
    decision:
      "Separated local demo mode strictly from production/staging configurations to prevent accidental exposure of local test sockets.",
    challenge:
      "Designing reproducible zero-cost staging workflows while keeping commercial provider assumptions honest.",
    link: "https://github.com/shreecloudai",
    accent: "#9B482C",
    year: "2026",
  },
  {
    id: "paisapilot",
    name: "LedgerPilot / RupeeRoute",
    status: "Architecture Prototype",
    category: "Web Platform",
    summary:
      "Educational financial product comparison platform built with Next.js App Router, TypeScript, PostgreSQL, and Prisma ORM with explicit regulatory boundaries.",
    decision:
      "Labeled illustrative demo data explicitly so unverified fees or commercial rates are never misrepresented as live offers.",
    challenge:
      "Modeling complex fee caps, waivers, and multi-card side-by-side comparison rules cleanly.",
    link: "https://github.com/shreecloudai",
    accent: "#696960",
    year: "2026",
  },
  {
    id: "skillatlas",
    name: "SkillAtlas",
    status: "Active Workspace",
    category: "Learning Tool",
    summary:
      "Structured skills and career mapping application built iteratively with local PostgreSQL data and automated screenshot auditing.",
    decision:
      "Relied on local PostgreSQL storage and automated visual audits during development to catch layout regressions early.",
    challenge:
      "Organizing structured learning paths cleanly without turning the interface into a cluttered dashboard.",
    link: "https://github.com/shreecloudai",
    accent: "#242420",
    year: "2026",
  },
] as const;

export const LIBRARY_RESOURCES = [
  {
    id: "rag-paper",
    title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    authors: "Lewis et al. (2020)",
    type: "Research Paper",
    topic: "RAG",
    note: "The foundational formulation pairing parametric seq2seq generation with dense non-parametric memory.",
    url: "https://arxiv.org/abs/2005.11401",
    shelf: "Papers",
  },
  {
    id: "attention-paper",
    title: "Attention Is All You Need",
    authors: "Vaswani et al. (2017)",
    type: "Research Paper",
    topic: "Transformers",
    note: "Self-attention reference architecture that underpins modern encoder and decoder models.",
    url: "https://arxiv.org/abs/1706.03762",
    shelf: "Papers",
  },
  {
    id: "lora-paper",
    title: "LoRA: Low-Rank Adaptation of Large Language Models",
    authors: "Hu et al. (2021)",
    type: "Research Paper",
    topic: "Fine-Tuning",
    note: "Practical parameter-efficient adaptation method used for drift-triggered tuning pipelines.",
    url: "https://arxiv.org/abs/2106.09685",
    shelf: "Papers",
  },
  {
    id: "ddia-book",
    title: "Designing Data-Intensive Applications",
    authors: "Martin Kleppmann",
    type: "Book",
    topic: "Systems",
    note: "Essential mental models for reliability, indexing, replication, and batch vs. stream processing.",
    url: "https://dataintensive.net/",
    shelf: "Books",
  },
  {
    id: "qdrant-docs",
    title: "Qdrant Documentation",
    authors: "Qdrant",
    type: "Documentation",
    topic: "Vector Search",
    note: "Reference for HNSW indexing, payload filtering, quantization, and collection tuning.",
    url: "https://qdrant.tech/documentation/",
    shelf: "Docs & Tools",
  },
  {
    id: "onnx-docs",
    title: "ONNX Runtime Performance Tuning",
    authors: "Microsoft",
    type: "Documentation",
    topic: "Inference",
    note: "Practical guide to graph optimization, INT8 quantization, and CPU/GPU execution providers.",
    url: "https://onnxruntime.ai/docs/performance/",
    shelf: "Docs & Tools",
  },
  {
    id: "vllm-docs",
    title: "vLLM Engine Documentation",
    authors: "vLLM Project",
    type: "Documentation",
    topic: "Serving",
    note: "High-throughput LLM serving with PagedAttention and continuous batching.",
    url: "https://docs.vllm.ai/",
    shelf: "Docs & Tools",
  },
  {
    id: "evidently-docs",
    title: "Evidently AI Documentation",
    authors: "Evidently AI",
    type: "Tool",
    topic: "LLMOps",
    note: "Open-source ML and LLM evaluation, drift checks, and regression monitoring.",
    url: "https://docs.evidentlyai.com/",
    shelf: "Docs & Tools",
  },
] as const;
