import { getSearchIndex } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { SearchClient } from "@/components/SearchClient";

export const metadata = buildPageMetadata({
  title: "Search",
  description:
    "Search across all published articles, research working papers, notes, experiments, and case studies.",
  path: "/search",
  noindex: true,
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const docs = getSearchIndex();

  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1000px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="mb-8 border-b border-[#E2DED5] pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            Full-Text Index
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-[#242420]">
            Search the library
          </h1>
          <p className="mt-2 text-sm text-[#696960]">
            Instant local search across titles, abstracts, notes, categories, and tags.
          </p>
        </header>

        <SearchClient docs={docs} initialQuery={q} />
      </div>
    </div>
  );
}
