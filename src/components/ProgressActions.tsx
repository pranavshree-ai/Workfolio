"use client";

import { useEffect, useState } from "react";
import { Bookmark, CheckCircle2 } from "lucide-react";
import {
  readProgress,
  toggleBookmark,
  toggleCompleted,
  trackView,
} from "@/lib/progress";

export function ProgressActions({
  href,
  title,
  kind,
}: {
  href: string;
  title: string;
  kind: string;
}) {
  const [bookmarked, setBookmarked] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    trackView({ href, title, kind });
    const p = readProgress();
    setBookmarked(p.bookmarks.some((b) => b.href === href));
    setCompleted(p.completed.includes(href));
  }, [href, title, kind]);

  return (
    <div className="flex flex-wrap items-center gap-2 no-print">
      <button
        type="button"
        onClick={() => setBookmarked(toggleBookmark({ href, title, kind }))}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
          bookmarked
            ? "border-[#9B482C] bg-[#9B482C] text-[#FDFCF9]"
            : "border-[#E2DED5] bg-[#F7F5EF] text-[#242420] hover:border-[#9B482C]"
        }`}
      >
        <Bookmark className="h-3.5 w-3.5" />
        {bookmarked ? "Saved" : "Bookmark"}
      </button>
      <button
        type="button"
        onClick={() => setCompleted(toggleCompleted(href))}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
          completed
            ? "border-[#166534] bg-[#CDE5D5] text-[#242420]"
            : "border-[#E2DED5] bg-[#F7F5EF] text-[#242420] hover:border-[#166534]"
        }`}
      >
        <CheckCircle2 className="h-3.5 w-3.5" />
        {completed ? "Completed" : "Mark complete"}
      </button>
    </div>
  );
}
