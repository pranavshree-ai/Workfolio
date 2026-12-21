"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CitationBox({
  bibtex,
  apa,
  plainText,
}: {
  bibtex: string;
  apa: string;
  plainText: string;
}) {
  const [format, setFormat] = useState<"bibtex" | "apa" | "plain">("bibtex");
  const [copied, setCopied] = useState(false);

  const text = format === "bibtex" ? bibtex : format === "apa" ? apa : plainText;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5 no-print">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {(["bibtex", "apa", "plain"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFormat(tab)}
              className={cn(
                "rounded-lg px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors",
                format === tab
                  ? "bg-[#242420] text-[#FDFCF9]"
                  : "text-[#696960] hover:bg-[#E2DED5]"
              )}
            >
              {tab === "plain" ? "Plain Text" : tab}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-1 text-xs font-medium text-[#242420] hover:border-[#9B482C]"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[#166534]" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy citation"}
        </button>
      </div>

      <pre className="mt-3 overflow-x-auto rounded-xl border border-[#E2DED5] bg-[#FDFCF9] p-4 font-mono text-xs leading-relaxed text-[#242420]">
        {text}
      </pre>
    </div>
  );
}
