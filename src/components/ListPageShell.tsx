import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ContentItem } from "@/lib/types";
import { categoryBgClass, cn, contentHref, contentTypeLabel, formatDate } from "@/lib/utils";

export function ListPageShell({
  eyebrow,
  title,
  description,
  items,
  emptyMessage = "No published entries in this section yet.",
}: {
  eyebrow: string;
  title: string;
  description: string;
  items: ContentItem[];
  emptyMessage?: string;
}) {
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1260px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="max-w-2xl border-b border-[#E2DED5] pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-editorial text-5xl leading-[1.06] text-[#242420] sm:text-[56px]">
            {title}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#696960]">
            {description}
          </p>
          <p className="mt-4 font-mono text-[11px] text-[#696960]">
            {items.length} published {items.length === 1 ? "entry" : "entries"}
          </p>
        </header>

        {items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm text-[#696960]">{emptyMessage}</p>
            <Link
              href="/"
              className="mt-4 inline-block rounded-xl border border-[#E2DED5] bg-[#F7F5EF] px-4 py-2 text-xs font-medium text-[#242420]"
            >
              Return home
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] transition-all hover:-translate-y-0.5 hover:border-[#CCC6B8] hover:shadow-[0_14px_30px_-16px_rgba(36,36,32,0.16)]"
              >
                {item.coverImage && (
                  <Link
                    href={contentHref(item.type, item.slug)}
                    className="block overflow-hidden border-b border-[#E2DED5] bg-[#F7F5EF]"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={item.coverImage}
                        alt={item.coverAlt || item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </Link>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                        categoryBgClass(item.categorySlug)
                      )}
                    >
                      {item.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#696960]">
                      {contentTypeLabel(item.type)}
                    </span>
                  </div>

                  <h2 className="mt-3 font-editorial text-2xl leading-tight text-[#242420] group-hover:text-[#9B482C]">
                    <Link href={contentHref(item.type, item.slug)}>
                      {item.title}
                    </Link>
                  </h2>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#696960]">
                    {item.summary}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-5 text-xs text-[#696960]">
                    <time dateTime={item.date}>
                      {formatDate(item.date)} · {item.readingTime}
                    </time>
                    <Link
                      href={contentHref(item.type, item.slug)}
                      className="inline-flex items-center gap-1 font-medium text-[#242420] group-hover:text-[#9B482C]"
                    >
                      Read
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
