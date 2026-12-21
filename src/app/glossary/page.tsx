import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getStoredGlossary } from "@/lib/studio-store";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Technical Glossary",
  description:
    "20+ concise, accurate definitions for AI, machine learning, RAG, mathematics, and MLOps concepts with formulas and interactive links.",
  path: "/glossary",
});

export default function GlossaryPage() {
  const entries = getStoredGlossary();
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1160px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="max-w-2xl border-b border-[#E2DED5] pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            Reference Index · {entries.length} Terms
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-[#242420] sm:text-[56px]">
            Glossary
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#696960]">
            Clear, compact definitions for the concepts referenced across articles,
            notes, and visual learning labs.
          </p>
        </header>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {entries.map((entry) => (
            <div key={entry.slug} id={entry.slug} className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">
                {entry.category}
              </p>
              <h2 className="mt-1 font-editorial text-2xl text-[#242420]">
                {entry.term}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#696960]">
                {entry.definition}
              </p>
              {entry.formula && (
                <p className="mt-3 rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-1.5 font-mono text-xs text-[#242420]">
                  {entry.formula}
                </p>
              )}
              {entry.relatedHref && (
                <Link
                  href={entry.relatedHref}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#9B482C] hover:underline"
                >
                  Explore related resource
                  <ArrowRight className="h-3 w-3" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
