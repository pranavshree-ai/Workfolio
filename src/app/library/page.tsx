import { BookOpen } from "lucide-react";
import { getStoredResources } from "@/lib/studio-store";
import { buildPageMetadata } from "@/lib/seo";
import { ResourcesExplorer } from "@/components/ResourcesExplorer";

export const metadata = buildPageMetadata({
  title: "Curated Resource Library",
  description:
    "Verified educational links, foundational research papers, open courses, books, and documentation for AI, ML, RAG, and software engineering.",
  path: "/library",
});

export default function LibraryPage() {
  const resources = getStoredResources();
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1260px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="max-w-2xl border-b border-[#E2DED5] pb-8">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            <BookOpen className="h-3.5 w-3.5" />
            Verified External Resources · {resources.length} Links
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-[#242420] sm:text-[56px]">
            Curated library
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#696960]">
            Authoritative courses, papers, books, and documentation verified on
            2026-12-21 — filterable by topic, difficulty, and resource type.
          </p>
        </header>

        <div className="mt-8">
          <ResourcesExplorer resources={resources} />
        </div>
      </div>
    </div>
  );
}
