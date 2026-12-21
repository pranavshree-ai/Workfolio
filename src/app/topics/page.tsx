import Link from "next/link";
import { getAllTopics, getCategoryCounts } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Topics",
  description:
    "Browse the knowledge base by subject folder, discipline, and technical tag.",
  path: "/topics",
});

export default function TopicsPage() {
  const folders = getCategoryCounts();
  const tags = getAllTopics();

  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1260px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="max-w-2xl border-b border-[#E2DED5] pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            Index by Subject
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-[#242420] sm:text-[56px]">
            Topics
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#696960]">
            Structured topic folders and tags linking related articles, working
            papers, experiments, and evergreen notes.
          </p>
        </header>

        <section className="mt-10">
          <h2 className="font-editorial text-3xl text-[#242420]">Primary Folders</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {folders.map((folder) => (
              <Link
                key={folder.slug}
                href={`/topics/${folder.slug}`}
                className="rounded-2xl border border-[#242420]/10 p-5 transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: folder.bgHex }}
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#242420]/70">
                  {folder.count} {folder.count === 1 ? "entry" : "entries"}
                </p>
                <h3 className="mt-2 font-editorial text-2xl text-[#242420]">
                  {folder.name}
                </h3>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 border-t border-[#E2DED5] pt-10">
          <h2 className="font-editorial text-3xl text-[#242420]">All Tags</h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {tags.map((tag) => (
              <Link
                key={tag.slug}
                href={`/topics/${tag.slug}`}
                className="rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1.5 text-xs font-medium text-[#242420] transition-colors hover:border-[#9B482C] hover:text-[#9B482C]"
              >
                {tag.name}{" "}
                <span className="ml-1 font-mono text-[10px] text-[#696960]">
                  {tag.count}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
