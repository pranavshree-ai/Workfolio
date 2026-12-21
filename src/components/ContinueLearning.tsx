"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, CheckCircle2, Clock, Compass } from "lucide-react";
import { readProgress, type VisitorProgress } from "@/lib/progress";

export function ContinueLearning() {
  const [progress, setProgress] = useState<VisitorProgress | null>(null);

  useEffect(() => {
    const sync = () => setProgress(readProgress());
    sync();
    window.addEventListener("wpj-progress-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("wpj-progress-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const hasAny =
    progress &&
    (progress.recentlyViewed.length > 0 ||
      progress.bookmarks.length > 0 ||
      progress.completed.length > 0 ||
      progress.savedPaths.length > 0);

  return (
    <div className="rounded-3xl border border-[#E2DED5] bg-[#F7F5EF] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
            Local Progress · No Account Required
          </p>
          <h2 className="mt-1 font-editorial text-3xl text-[#242420] sm:text-4xl">
            Continue learning
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[#242420]">
          <span className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-1">
            {progress?.completed.length ?? 0} completed
          </span>
          <span className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-1">
            {progress?.bookmarks.length ?? 0} bookmarked
          </span>
        </div>
      </div>

      {!hasAny ? (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-[#CCC6B8] bg-[#FDFCF9] p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Compass className="mt-0.5 h-5 w-5 text-[#9B482C]" />
            <div>
              <p className="text-sm font-medium text-[#242420]">
                Your reading history is stored privately in this browser.
              </p>
              <p className="mt-1 text-xs text-[#696960]">
                Open any article, note, playground, or learning path to track progress and bookmark items for later.
              </p>
            </div>
          </div>
          <Link
            href="/paths"
            className="shrink-0 rounded-xl bg-[#242420] px-4 py-2 text-xs font-medium text-[#FDFCF9] hover:bg-[#9B482C]"
          >
            Browse learning paths
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#696960]">
              <Clock className="h-3.5 w-3.5 text-[#9B482C]" />
              Recently viewed
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {progress!.recentlyViewed.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex items-center justify-between gap-2 text-[#242420] hover:text-[#9B482C]">
                    <span className="truncate">{item.title}</span>
                    {progress!.completed.includes(item.href) && (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#166534]" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#696960]">
              <Bookmark className="h-3.5 w-3.5 text-[#9B482C]" />
              Bookmarks
            </p>
            {progress!.bookmarks.length === 0 ? (
              <p className="mt-3 text-xs text-[#696960]">No bookmarks saved yet.</p>
            ) : (
              <ul className="mt-3 space-y-2 text-sm">
                {progress!.bookmarks.slice(0, 4).map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="truncate block text-[#242420] hover:text-[#9B482C]">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
