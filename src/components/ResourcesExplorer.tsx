"use client";

import { useState, useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import type { CuratedResource } from "@/data/resources";
import { cn } from "@/lib/utils";

export function ResourcesExplorer({
  resources,
  limit,
}: {
  resources: CuratedResource[];
  limit?: number;
}) {
  const [topic, setTopic] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [resourceType, setResourceType] = useState("All");

  const topics = useMemo(
    () => ["All", ...Array.from(new Set(resources.map((r) => r.topic)))],
    [resources]
  );
  const types = useMemo(
    () => ["All", ...Array.from(new Set(resources.map((r) => r.resourceType)))],
    [resources]
  );

  const filtered = useMemo(() => {
    const list = resources.filter(
      (r) =>
        (topic === "All" || r.topic === topic) &&
        (difficulty === "All" || r.difficulty === difficulty) &&
        (resourceType === "All" || r.resourceType === resourceType)
    );
    return limit ? list.slice(0, limit) : list;
  }, [resources, topic, difficulty, resourceType, limit]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <select
          aria-label="Filter by topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-1.5 text-xs text-[#242420]"
        >
          {topics.map((t) => (
            <option key={t} value={t}>{t === "All" ? "All topics" : t}</option>
          ))}
        </select>
        <select
          aria-label="Filter by difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-1.5 text-xs text-[#242420]"
        >
          {["All", "Beginner", "Intermediate", "Advanced"].map((d) => (
            <option key={d} value={d}>{d === "All" ? "All levels" : d}</option>
          ))}
        </select>
        <select
          aria-label="Filter by type"
          value={resourceType}
          onChange={(e) => setResourceType(e.target.value)}
          className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-1.5 text-xs text-[#242420]"
        >
          {types.map((t) => (
            <option key={t} value={t}>{t === "All" ? "All types" : t}</option>
          ))}
        </select>
        {(topic !== "All" || difficulty !== "All" || resourceType !== "All") && (
          <button
            type="button"
            onClick={() => { setTopic("All"); setDifficulty("All"); setResourceType("All"); }}
            className="text-xs font-medium text-[#9B482C] hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((res) => (
          <a
            key={res.id}
            href={res.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-5 transition-colors hover:border-[#9B482C]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                <span className="text-[#9B482C]">{res.resourceType} · {res.topic}</span>
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5",
                    res.cost === "Free" ? "bg-[#CDE5D5]/70 text-[#242420]" : "bg-[#F4DD86]/70 text-[#242420]"
                  )}
                >
                  {res.cost}
                </span>
              </div>
              <h3 className="mt-2 font-editorial text-2xl leading-snug text-[#242420] group-hover:text-[#9B482C]">
                {res.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#696960]">
                {res.provider} · {res.difficulty}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#696960]">
                {res.description}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#E2DED5] font-mono text-[10px] text-[#696960]">
              <span>Verified {res.lastVerified}</span>
              <span className="inline-flex items-center gap-1 text-[#242420]">
                Open
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
