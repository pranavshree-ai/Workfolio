"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";
import type { ContentItem } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

/**
 * Ramp-inspired 3D layered paper stack showcase for featured research working papers.
 * Uses subtle CSS perspective transforms and gracefully stays flat on reduced motion.
 */
export function ResearchShowcase({ papers }: { papers: ContentItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  if (papers.length === 0) return null;

  const active = papers[activeIdx] ?? papers[0]!;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      {/* Left: Interactive layered document stack */}
      <div className="lg:col-span-6">
        <div
          className="relative mx-auto flex min-h-[370px] max-w-[460px] items-center justify-center sm:min-h-[410px]"
          style={{ perspective: "1200px" }}
        >
          {papers.slice(0, 3).map((paper, idx) => {
            const offset = idx - activeIdx;
            const isFront = idx === activeIdx;
            const translateX = offset * 34;
            const translateY = Math.abs(offset) * 16;
            const rotateY = offset * -10;
            const rotateZ = offset * 2.6;
            const scale = isFront ? 1 : 0.92 - Math.abs(offset) * 0.03;
            const zIndex = isFront ? 30 : 20 - Math.abs(offset) * 5;

            return (
              <button
                key={paper.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Select research paper: ${paper.title}`}
                className={cn(
                  "absolute w-[290px] rounded-xl border border-[#E2DED5] bg-[#FDFCF9] p-6 text-left transition-all duration-500 ease-out sm:w-[330px]",
                  isFront
                    ? "shadow-[0_24px_48px_-20px_rgba(36,36,32,0.28),0_6px_16px_-8px_rgba(36,36,32,0.12)]"
                    : "cursor-pointer opacity-85 shadow-[0_14px_28px_-16px_rgba(36,36,32,0.2)] hover:opacity-100"
                )}
                style={{
                  zIndex,
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                }}
              >
                {/* Document header strip */}
                <div className="flex items-center justify-between border-b border-[#E2DED5] pb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9B482C]">
                    <FileText className="h-3.5 w-3.5" />
                    {paper.research?.version || "v1.0"}
                  </span>
                  <span className="rounded bg-[#D8C7ED]/65 px-2 py-0.5 font-mono text-[10px] text-[#242420]">
                    {paper.research?.kind?.replace("-", " ") || "working paper"}
                  </span>
                </div>

                {/* Title & abstract lines */}
                <p className="mt-4 font-editorial text-2xl leading-[1.15] text-[#242420]">
                  {paper.title}
                </p>
                <p className="mt-3 line-clamp-4 text-xs leading-relaxed text-[#696960]">
                  {paper.research?.abstract || paper.summary}
                </p>

                {/* Faux paper rule footer */}
                <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#E2DED5] pt-3 font-mono text-[10px] text-[#696960]">
                  <span>{paper.research?.authors?.join(", ") || "Pranav Jadhav"}</span>
                  <span>{formatDate(paper.date)}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selector dots */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {papers.slice(0, 3).map((paper, idx) => (
            <button
              key={paper.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "h-2 rounded-full transition-all",
                idx === activeIdx
                  ? "w-7 bg-[#9B482C]"
                  : "w-2 bg-[#CCC6B8] hover:bg-[#696960]"
              )}
              aria-label={`Show paper ${idx + 1}: ${paper.title}`}
            />
          ))}
        </div>
      </div>

      {/* Right: Active paper editorial readout */}
      <div className="lg:col-span-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1 font-mono text-[11px] text-[#696960]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9B482C]" />
          {active.research?.statusLabel || "Working Paper · Not peer-reviewed"}
        </div>

        <h3 className="mt-4 font-editorial text-3xl leading-[1.12] text-[#242420] sm:text-4xl">
          {active.title}
        </h3>

        <p className="mt-2 font-mono text-xs text-[#696960]">
          By {active.research?.authors?.join(", ") || "Pranav Jadhav"} ·{" "}
          {formatDate(active.date)} · {active.readingTime}
        </p>

        <p className="mt-5 text-[15px] leading-relaxed text-[#696960]">
          {active.research?.abstract || active.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {(active.research?.keywords || active.tags).slice(0, 5).map((kw) => (
            <span
              key={kw}
              className="rounded-md border border-[#E2DED5] bg-[#F7F5EF] px-2.5 py-1 font-mono text-[11px] text-[#242420]"
            >
              {kw}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href={`/research/${active.slug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#242420] px-5 py-2.5 text-sm font-medium text-[#FDFCF9] transition-colors hover:bg-[#9B482C]"
          >
            Read online
            <ArrowRight className="h-4 w-4" />
          </Link>
          {active.research?.pdfUrl && (
            <a
              href={active.research.pdfUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-5 py-2.5 text-sm font-medium text-[#242420] transition-colors hover:border-[#9B482C] hover:text-[#9B482C]"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
