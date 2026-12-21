import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS, getAllContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Collections",
  description:
    "Curated topic series grouping articles, research working papers, experiments, and notes into coherent reading tracks.",
  path: "/collections",
});

export default function CollectionsPage() {
  const all = getAllContent({ includeDrafts: false });

  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1260px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="max-w-2xl border-b border-[#E2DED5] pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            Curated Reading Tracks
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-[#242420] sm:text-[56px]">
            Collections
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#696960]">
            Multi-format groupings connecting articles, research reports, case
            studies, and notes around a single engineering theme.
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {COLLECTIONS.map((col) => {
            const count = all.filter((i) => i.collection === col.slug).length;
            return (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#242420]/10 p-7 transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-16px_rgba(36,36,32,0.18)]"
                style={{ backgroundColor: col.accentColor }}
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#242420]/70">
                    {count} {count === 1 ? "publication" : "publications"}
                  </span>
                  <h2 className="mt-3 font-editorial text-3xl text-[#242420]">
                    {col.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#242420]/80">
                    {col.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#242420]">
                  Open collection
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
