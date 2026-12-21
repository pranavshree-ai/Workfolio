"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, Clock } from "lucide-react";
import type { ContentType, SearchDocument } from "@/lib/types";
import { contentTypeLabel, formatDate, cn } from "@/lib/utils";

const TYPE_FILTERS: Array<{ value: ContentType | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "article", label: "Articles" },
  { value: "research", label: "Research" },
  { value: "note", label: "Notes" },
  { value: "experiment", label: "Experiments" },
  { value: "case-study", label: "Case Studies" },
];

const RECENT_KEY = "wpj_recent_searches";

export function SearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<ContentType | "all">("all");
  const [results, setResults] = useState<SearchDocument[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
      try {
        const stored = localStorage.getItem(RECENT_KEY);
        if (stored) setRecent(JSON.parse(stored));
      } catch {
        // ignore storage errors
      }
    }
  }, [open]);

  const fetchResults = useCallback(
    async (q: string, filterType: ContentType | "all") => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (q.trim()) params.set("q", q.trim());
        if (filterType !== "all") params.set("type", filterType);
        const res = await fetch(`/api/search?${params.toString()}`);
        if (!res.ok) return;
        const data = (await res.json()) as { results: SearchDocument[] };
        setResults(data.results || []);
        setActiveIndex(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      void fetchResults(query, type);
    }, 120);
    return () => clearTimeout(timer);
  }, [query, type, open, fetchResults]);

  const saveRecent = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    try {
      const next = [trimmed, ...recent.filter((r) => r !== trimmed)].slice(0, 5);
      setRecent(next);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const navigateTo = (href: string) => {
    saveRecent(query);
    onClose();
    router.push(href);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0 ? (prev + 1) % results.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === "Enter" && results[activeIndex]) {
        e.preventDefault();
        navigateTo(results[activeIndex].href);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search publications"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#242420]/40 px-4 pt-20 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] shadow-[0_28px_60px_-20px_rgba(36,36,32,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input bar */}
        <div className="flex items-center gap-3 border-b border-[#E2DED5] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#696960]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, research papers, notes, tags..."
            className="w-full bg-transparent text-sm text-[#242420] placeholder:text-[#696960]/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="rounded p-1 text-[#696960] hover:bg-[#F7F5EF]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[#E2DED5] bg-[#F7F5EF] px-2 py-0.5 font-mono text-[10px] text-[#696960]"
          >
            ESC
          </button>
        </div>

        {/* Type filters */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#E2DED5] bg-[#F7F5EF]/60 px-4 py-2">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setType(f.value)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                type === f.value
                  ? "bg-[#242420] text-[#FDFCF9]"
                  : "text-[#696960] hover:bg-[#E2DED5]/60 hover:text-[#242420]"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {!query.trim() && recent.length > 0 && (
            <div className="px-2 pb-2 pt-1">
              <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#696960]">
                <Clock className="h-3 w-3" />
                Recent searches
              </p>
              <div className="flex flex-wrap gap-1.5">
                {recent.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setQuery(r)}
                    className="rounded-md border border-[#E2DED5] bg-[#F7F5EF] px-2 py-1 text-xs text-[#242420] hover:border-[#9B482C]"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading ? (
            <p className="px-3 py-8 text-center text-sm text-[#696960]">
              Searching library...
            </p>
          ) : results.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[#696960]">
              No matching publications found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-1">
              {results.slice(0, 10).map((doc, idx) => (
                <li key={doc.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(doc.href)}
                    className={cn(
                      "flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                      idx === activeIndex
                        ? "bg-[#F0EBE1] text-[#242420]"
                        : "hover:bg-[#F7F5EF]"
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#E2DED5]/70 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[#242420]">
                          {contentTypeLabel(doc.type)}
                        </span>
                        <span className="font-mono text-[11px] text-[#696960]">
                          {formatDate(doc.date)}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-sm font-medium text-[#242420]">
                        {doc.title}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#696960]">
                        {doc.summary}
                      </p>
                    </div>
                    <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-[#696960]" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E2DED5] bg-[#F7F5EF]/60 px-4 py-2 text-[11px] text-[#696960]">
          <span>Use ↑ ↓ to navigate, Enter to open</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              router.push(`/search${query ? `?q=${encodeURIComponent(query)}` : ""}`);
            }}
            className="font-medium text-[#9B482C] hover:underline"
          >
            Open full search page →
          </button>
        </div>
      </div>
    </div>
  );
}
