import type { ContentType, SearchDocument } from "./types";

export interface SearchOptions {
  query: string;
  type?: ContentType | "all";
  topic?: string;
  sort?: "relevance" | "newest" | "oldest";
}

export interface SearchResult {
  doc: SearchDocument;
  score: number;
}

export function searchDocuments(
  docs: SearchDocument[],
  options: SearchOptions
): SearchResult[] {
  const q = options.query.trim().toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);

  let filtered = docs;
  if (options.type && options.type !== "all") {
    filtered = filtered.filter((d) => d.type === options.type);
  }
  if (options.topic && options.topic !== "all") {
    filtered = filtered.filter(
      (d) =>
        d.categorySlug === options.topic ||
        d.tags.some((t) => t.toLowerCase() === options.topic?.toLowerCase())
    );
  }

  const scored: SearchResult[] = filtered
    .map((doc) => {
      if (terms.length === 0) {
        return { doc, score: 1 };
      }

      const title = doc.title.toLowerCase();
      const summary = doc.summary.toLowerCase();
      const tags = doc.tags.join(" ").toLowerCase();
      const category = doc.category.toLowerCase();
      const excerpt = doc.excerpt.toLowerCase();

      let score = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 10;
        if (title.startsWith(term)) score += 4;
        if (tags.includes(term)) score += 6;
        if (category.includes(term)) score += 5;
        if (summary.includes(term)) score += 4;
        if (excerpt.includes(term)) score += 2;
      }

      return { doc, score };
    })
    .filter((entry) => entry.score > 0);

  if (options.sort === "newest") {
    return scored.sort(
      (a, b) => new Date(b.doc.date).getTime() - new Date(a.doc.date).getTime()
    );
  }
  if (options.sort === "oldest") {
    return scored.sort(
      (a, b) => new Date(a.doc.date).getTime() - new Date(b.doc.date).getTime()
    );
  }
  return scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return new Date(b.doc.date).getTime() - new Date(a.doc.date).getTime();
  });
}
