import { describe, expect, it } from "vitest";
import { searchDocuments } from "../search";
import { signSessionToken, verifySessionToken } from "../auth";
import { slugify, contentHref } from "../utils";
import type { SearchDocument } from "../types";

const MOCK_DOCS: SearchDocument[] = [
  {
    id: "1",
    title: "Building a Multilingual RAG System",
    slug: "multilingual-rag",
    type: "article",
    href: "/articles/multilingual-rag",
    summary: "Qdrant and Sentence-BERT over 100K+ government PDFs.",
    category: "LLM Engineering",
    categorySlug: "llm-engineering",
    tags: ["RAG", "Qdrant"],
    date: "2026-12-18",
    readingTime: "5 min read",
    excerpt: "Marathi English bilingual querying with zero hallucination guardrails.",
  },
  {
    id: "2",
    title: "Execution-First AI Coding Workflows",
    slug: "execution-first",
    type: "article",
    href: "/articles/execution-first",
    summary: "Adaptive modes in SwiftCode.",
    category: "Software Engineering",
    categorySlug: "software-engineering",
    tags: ["SwiftCode", "Agents"],
    date: "2026-12-16",
    readingTime: "4 min read",
    excerpt: "Reducing unnecessary repo scans before making the first edit.",
  },
];

describe("searchDocuments", () => {
  it("ranks title match higher than unrelated items", () => {
    const results = searchDocuments(MOCK_DOCS, { query: "RAG" });
    expect(results.length).toBe(1);
    expect(results[0]?.doc.id).toBe("1");
  });

  it("filters by content type", () => {
    const results = searchDocuments(MOCK_DOCS, { query: "", type: "research" });
    expect(results.length).toBe(0);
  });
});

describe("utils", () => {
  it("slugifies strings cleanly", () => {
    expect(slugify("Building a Multilingual RAG System!")).toBe(
      "building-a-multilingual-rag-system"
    );
  });

  it("builds accurate content hrefs", () => {
    expect(contentHref("research", "grgpt-paper")).toBe("/research/grgpt-paper");
    expect(contentHref("case-study", "grgpt")).toBe("/case-studies/grgpt");
  });
});

describe("auth session tokens", () => {
  it("signs and verifies valid tokens", () => {
    const token = signSessionToken("pranav.shree96@gmail.com");
    const parsed = verifySessionToken(token);
    expect(parsed?.email).toBe("pranav.shree96@gmail.com");
  });

  it("rejects tampered tokens", () => {
    const token = signSessionToken("pranav.shree96@gmail.com");
    expect(verifySessionToken(`${token}tampered`)).toBeNull();
  });
});
