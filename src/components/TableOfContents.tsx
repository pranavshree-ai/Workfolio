"use client";

import { useState } from "react";
import { ChevronDown, List } from "lucide-react";
import type { HeadingItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function TableOfContents({ headings }: { headings: HeadingItem[] }) {
  const [open, setOpen] = useState(false);
  if (headings.length === 0) return null;

  return (
    <>
      {/* Mobile collapsible TOC */}
      <div className="mb-8 rounded-xl border border-[#E2DED5] bg-[#F7F5EF] lg:hidden no-print">
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-expanded={open}
          className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-[#242420]"
        >
          <span className="inline-flex items-center gap-2">
            <List className="h-4 w-4 text-[#9B482C]" />
            On this page ({headings.length})
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              open && "rotate-180"
            )}
          />
        </button>
        {open && (
          <ul className="space-y-1.5 border-t border-[#E2DED5] px-4 py-3 text-sm">
            {headings.map((h) => (
              <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                <a
                  href={`#${h.id}`}
                  onClick={() => setOpen(false)}
                  className="text-[#696960] hover:text-[#9B482C]"
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Desktop sticky TOC */}
      <aside className="hidden lg:block no-print" aria-label="Table of contents">
        <div className="sticky top-24 rounded-2xl border border-[#E2DED5] bg-[#F7F5EF]/80 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#696960]">
            On this page
          </p>
          <ul className="mt-3 space-y-2 text-[13px] leading-snug">
            {headings.map((h) => (
              <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                <a
                  href={`#${h.id}`}
                  className="text-[#696960] transition-colors hover:text-[#9B482C]"
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
