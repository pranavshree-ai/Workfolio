import Link from "next/link";
import { getAllContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { contentHref, contentTypeLabel, formatDate } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Archive",
  description:
    "Chronological index of every published article, research working paper, case study, experiment, and note.",
  path: "/archive",
});

export default function ArchivePage() {
  const items = getAllContent({ includeDrafts: false });

  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1000px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="border-b border-[#E2DED5] pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            Chronological Index
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-[#242420] sm:text-[56px]">
            Archive
          </h1>
          <p className="mt-3 text-sm text-[#696960]">
            {items.length} published entries sorted newest first. Drafts are excluded.
          </p>
        </header>

        <ul className="mt-6 divide-y divide-[#E2DED5]">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={contentHref(item.type, item.slug)}
                className="group flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">
                    <span>{contentTypeLabel(item.type)}</span>
                    <span className="text-[#CCC6B8]">·</span>
                    <span className="text-[#696960]">{item.category}</span>
                  </div>
                  <p className="mt-1 font-editorial text-2xl leading-snug text-[#242420] group-hover:text-[#9B482C]">
                    {item.title}
                  </p>
                </div>
                <time
                  dateTime={item.date}
                  className="shrink-0 font-mono text-xs text-[#696960]"
                >
                  {formatDate(item.date)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
