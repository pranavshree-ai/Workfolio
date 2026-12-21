import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "public", "papers");
fs.mkdirSync(outDir, { recursive: true });

function escapePdfText(text) {
  return String(text)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function buildMinimalPdf({ title, subtitle, author, status, lines }) {
  const contentLines = [
    "BT",
    "/F1 18 Tf",
    "54 740 Td",
    `(${escapePdfText(title)}) Tj`,
    "0 -22 Td",
    "/F1 11 Tf",
    `(${escapePdfText(subtitle)}) Tj`,
    "0 -20 Td",
    "/F1 10 Tf",
    `(${escapePdfText(`${author}  |  ${status}`)}) Tj`,
    "0 -18 Td",
    "(--------------------------------------------------------------------------------) Tj",
    "0 -22 Td",
  ];

  for (const line of lines) {
    contentLines.push(`(${escapePdfText(line)}) Tj`);
    contentLines.push("0 -15 Td");
  }
  contentLines.push("ET");

  const stream = contentLines.join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${Buffer.byteLength(stream, "utf8")} >> stream\n${stream}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj + "\n";
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return pdf;
}

const papers = [
  {
    file: "multilingual-rag-gov-documents.pdf",
    title: "Multilingual RAG for Government Documents",
    subtitle: "Architectural Notes from Indexing 100K+ Maharashtra GR and Tender PDFs",
    author: "Pranav Jadhav (work.pranavjadhav.in)",
    status: "Working Paper · Not peer-reviewed · 2026",
    lines: [
      "Abstract",
      "Public-sector document repositories combine dense tabular layouts, scanned PDFs,",
      "and bilingual Marathi-English phrasing. This working paper documents the practical",
      "retrieval architecture behind GRGPT, a domain-restricted RAG assistant built over",
      "100K+ Maharashtra Government Resolution and tender PDFs indexed in Qdrant",
      "(1,037,086 vector chunks with Sentence-BERT embeddings).",
      "",
      "Key Architectural Choices",
      "1. Domain-restricted retrieval with explicit citation grounding.",
      "2. Sentence-BERT dense embeddings paired with lexical search considerations.",
      "3. 2-3 second context retrieval target over a million-vector Qdrant cluster.",
      "4. Structured verification focused on answer correctness and hallucination guardrails.",
      "",
      "Limitations",
      "This working paper captures engineering observations from an internship build.",
      "It is not a peer-reviewed benchmark study and does not publish private government",
      "datasets. Full HTML version: https://work.pranavjadhav.in/research/multilingual-rag-gov-documents",
    ],
  },
  {
    file: "evaluating-llm-pipelines-dual-judge.pdf",
    title: "Dual AI-Judge Evaluation for LLM Pipelines",
    subtitle: "Structured Factuality, Coherence, and Drift Telemetry",
    author: "Pranav Jadhav (work.pranavjadhav.in)",
    status: "Technical Report · Working Paper · 2026",
    lines: [
      "Abstract",
      "Evaluating production LLM outputs requires repeatable, schema-bound checks rather",
      "than ad-hoc manual spot testing. This technical report summarizes the dual-judge",
      "design used in LLM-Eval, comparing Claude and GPT evaluators with Pydantic",
      "structured output schemas across factuality, coherence, and toxicity.",
      "",
      "Recorded Engineering Observations",
      "- Dual independent judges with rubric prompts reached 94% inter-rater agreement",
      "  on internal evaluation runs.",
      "- Local scoring/routing layers kept p50 latency under 50ms.",
      "- Drift monitoring and experiment tracking integrated Evidently AI and MLflow.",
      "",
      "Limitations",
      "LLM-as-judge systems inherit evaluator biases and should be paired with periodic",
      "human audits on domain-critical queries. Not peer-reviewed.",
      "Full HTML version: https://work.pranavjadhav.in/research/evaluating-llm-pipelines-dual-judge",
    ],
  },
];

for (const paper of papers) {
  const pdf = buildMinimalPdf(paper);
  fs.writeFileSync(path.join(outDir, paper.file), pdf, "utf8");
  console.log(`Generated public/papers/${paper.file}`);
}
