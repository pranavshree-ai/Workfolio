"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { ContentType, SearchDocument } from "@/lib/types";
import { searchDocuments } from "@/lib/search";
import { cn, contentTypeLabel, formatDate } from "@/lib/utils";

const TYPES: Array<{ value: ContentType | "all"; label: string }> = [
  { value: "all", label: "All types" },
  { value: "article", label: "Articles" },
  { value: "research", label: "Research" },
  { value: "note", label: "Notes" },
  { value: "experiment", label: "Experiments" },
  { value: "case-study", label: "Case Studies" },
];

export function SearchClient({
  docs,
  initialQuery,
}: {
  docs: SearchDocument[];
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState<ContentType | "all">("all");
  const [sort, setSort] = useState<"relevance" | "newest" | "oldest">("relevance");

  const results = useMemo(
    () => searchDocuments(docs, { query, type, sort }),
    [docs, query, type, sort]
  );

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#696960]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search titles, abstracts, notes, tags..."
            className="w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] py-3 pl-10 pr-4 text-sm text-[#242420] focus:border-[#9B482C] focus:outline-none"
          />
        </div>
        <select
          aria-label="Sort results"
          value={sort}
          onChange={(e) => setSort(e.target.value as "relevance" | "newest" | "oldest")}
          className="rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-3 text-sm text-[#242420]"
        >
          <option value="relevance">Sort: Relevance</option>
          <option value="newest">Sort: Newest first</option>
          <option value="oldest">Sort: Oldest first</option>
        </select>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setType(t.value)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
              type === t.value
                ? "border-[#242420] bg-[#242420] text-[#FDFCF9]"
                : "border-[#E2DED5] bg-[#F7F5EF] text-[#696960] hover:text-[#242420]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <p className="mt-6 font-mono text-[11px] text-[#696960]">
        Showing {results.length} {results.length === 1 ? "result" : "results"}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-[#E2DED5] bg-[#F7F5EF] p-12 text-center text-sm text-[#696960]">
          No publications matched your query. Try broader keywords like &ldquo;RAG&rdquo;, &ldquo;Qdrant&rdquo;, &ldquo;ONNX&rdquo;, or &ldquo;SwiftCode&rdquo;.
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[#E2DED5]">
          {results.map(({ doc }) => (
            <li key={doc.id}>
              <Link
                href={doc.href}
                className="group flex items-start justify-between gap-4 py-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                    <span className="rounded bg-[#E2DED5]/70 px-1.5 py-0.5 text-[#242420]">
                      {contentTypeLabel(doc.type)}
                    </span>
                    <span className="text-[#9B482C]">{doc.category}</span>
                    <span className="text-[#696960]">{formatDate(doc.date)}</span>
                  </div>
                  <h2 className="mt-2 font-editorial text-2xl text-[#242420] group-hover:text-[#9B482C]">
                    {doc.title}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-[#696960]">
                    {doc.summary}
                  </p>
                </div>
                <ArrowRight className="mt-4 h-4 w-4 shrink-0 text-[#696960] group-hover:text-[#9B482C]" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
