"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ContentItem } from "@/lib/types";
import { categoryBgClass, cn, contentHref, formatDate } from "@/lib/utils";

export function LatestArticlesSection({ items }: { items: ContentItem[] }) {
  const categories = [
    "All",
    ...Array.from(new Set(items.map((item) => item.category))),
  ];
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? items
      : items.filter((item) => item.category === selected);

  return (
    <div>
      {/* Filter pills */}
      <div className="mb-7 flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
              selected === cat
                ? "border-[#242420] bg-[#242420] text-[#FDFCF9]"
                : "border-[#E2DED5] bg-[#F7F5EF] text-[#696960] hover:border-[#CCC6B8] hover:text-[#242420]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Three-column editorial grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 6).map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] transition-all hover:-translate-y-0.5 hover:border-[#CCC6B8] hover:shadow-[0_14px_30px_-16px_rgba(36,36,32,0.16)]"
          >
            <Link href={contentHref(item.type, item.slug)} className="block overflow-hidden border-b border-[#E2DED5] bg-[#F7F5EF]">
              <div className="relative aspect-[16/10] w-full">
                {item.coverImage ? (
                  <Image
                    src={item.coverImage}
                    alt={item.coverAlt || item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-6 font-editorial text-2xl text-[#696960]/40">
                    {item.category}
                  </div>
                )}
              </div>
            </Link>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                    categoryBgClass(item.categorySlug)
                  )}
                >
                  {item.category}
                </span>
                <span className="font-mono text-[11px] text-[#696960]">
                  {item.readingTime}
                </span>
              </div>

              <h3 className="mt-3 font-editorial text-[23px] leading-[1.18] text-[#242420] transition-colors group-hover:text-[#9B482C]">
                <Link href={contentHref(item.type, item.slug)}>
                  {item.title}
                </Link>
              </h3>

              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#696960]">
                {item.summary}
              </p>

              <div className="mt-auto flex items-center justify-between pt-5 text-xs text-[#696960]">
                <time dateTime={item.date}>{formatDate(item.date)}</time>
                <Link
                  href={contentHref(item.type, item.slug)}
                  className="inline-flex items-center gap-1 font-medium text-[#242420] transition-colors group-hover:text-[#9B482C]"
                >
                  Read
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
