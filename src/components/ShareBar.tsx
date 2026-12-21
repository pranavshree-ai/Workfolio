"use client";

import { useState } from "react";
import { Check, Link2, Printer } from "lucide-react";

export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 no-print" aria-label={`Share ${title}`}>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1.5 text-xs font-medium text-[#242420] transition-colors hover:border-[#9B482C]"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[#166534]" /> : <Link2 className="h-3.5 w-3.5" />}
        {copied ? "Link copied" : "Copy link"}
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1.5 text-xs font-medium text-[#242420] transition-colors hover:border-[#9B482C]"
      >
        <Printer className="h-3.5 w-3.5" />
        Print
      </button>
    </div>
  );
}
