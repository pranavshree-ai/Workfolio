import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Download, ExternalLink, Sparkles } from "lucide-react";
import type { ContentItem, HeadingItem } from "@/lib/types";
import { SITE_CONFIG } from "@/lib/site";
import { buildCitations } from "@/lib/citations";
import { breadcrumbJsonLd, contentJsonLd } from "@/lib/seo";
import { categoryBgClass, cn, contentHref, contentTypeLabel, formatDate } from "@/lib/utils";
import { ArticleBody } from "./ArticleBody";
import { CitationBox } from "./CitationBox";
import { JsonLd } from "./JsonLd";
import { ReadingProgress } from "./ReadingProgress";
import { ShareBar } from "./ShareBar";
import { ProgressActions } from "./ProgressActions";
import { TableOfContents } from "./TableOfContents";

const SECTION_PATH: Record<ContentItem["type"], { label: string; href: string }> = {
  article: { label: "Articles", href: "/articles" },
  research: { label: "Research", href: "/research" },
  note: { label: "Notes", href: "/notes" },
  experiment: { label: "Experiments", href: "/experiments" },
  "case-study": { label: "Case Studies", href: "/case-studies" },
};

export function DetailView({
  item,
  html,
  headings,
  related,
  previous,
  next,
}: {
  item: ContentItem;
  html: string;
  headings: HeadingItem[];
  related: ContentItem[];
  previous: ContentItem | null;
  next: ContentItem | null;
}) {
  const section = SECTION_PATH[item.type];
  const citations = item.type === "research" ? buildCitations(item) : null;

  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <ReadingProgress />
      <JsonLd data={contentJsonLd(item)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Work", path: "/" },
          { name: section.label, path: section.href },
          { name: item.title, path: contentHref(item.type, item.slug) },
        ])}
      />

      <article className="editorial-sheet mx-auto max-w-[1260px] rounded-3xl px-5 py-8 sm:px-10 sm:py-12 lg:px-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#696960] no-print">
          <Link href="/" className="hover:text-[#9B482C]">Work</Link>
          <span>/</span>
          <Link href={section.href} className="hover:text-[#9B482C]">{section.label}</Link>
          <span>/</span>
          <span className="text-[#242420] truncate max-w-[260px] sm:max-w-none">{item.title}</span>
        </nav>

        {/* Header */}
        <header className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "rounded-md px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider",
                categoryBgClass(item.categorySlug)
              )}
            >
              {item.category}
            </span>
            <span className="rounded-md border border-[#E2DED5] bg-[#F7F5EF] px-2 py-0.5 font-mono text-[11px] text-[#696960]">
              {contentTypeLabel(item.type)}
            </span>
            {item.noteMaturity && (
              <span className="rounded-md border border-[#E2DED5] bg-[#CDE5D5]/55 px-2 py-0.5 font-mono text-[11px] capitalize text-[#242420]">
                {item.noteMaturity} note
              </span>
            )}
            {item.research?.statusLabel && (
              <span className="rounded-md border border-[#E2DED5] bg-[#D8C7ED]/55 px-2 py-0.5 font-mono text-[11px] text-[#242420]">
                {item.research.statusLabel}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-editorial text-4xl leading-[1.08] text-[#242420] sm:text-5xl lg:text-[56px]">
            {item.title}
          </h1>

          {item.subtitle && (
            <p className="mt-4 text-lg leading-relaxed text-[#696960]">
              {item.subtitle}
            </p>
          )}

          {/* Author & Dates */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#E2DED5] py-4">
            <div className="flex items-center gap-3">
              <Image
                src={SITE_CONFIG.author.photo}
                alt={SITE_CONFIG.author.name}
                width={38}
                height={38}
                className="h-9 w-9 rounded-full border border-[#E2DED5] object-cover"
              />
              <div>
                <p className="text-sm font-medium text-[#242420]">
                  {item.research?.authors?.join(", ") || SITE_CONFIG.author.name}
                </p>
                <p className="font-mono text-[11px] text-[#696960]">
                  Published <time dateTime={item.date}>{formatDate(item.date)}</time>
                  {item.updated && item.updated !== item.date && (
                    <> · Updated <time dateTime={item.updated}>{formatDate(item.updated)}</time></>
                  )}
                  <> · {item.readingTime}</>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ProgressActions
                href={contentHref(item.type, item.slug)}
                title={item.title}
                kind={item.type}
              />
              <ShareBar title={item.title} />
            </div>
          </div>
        </header>

        {/* Research quick action bar */}
        {item.type === "research" && item.research && (
          <div className="mt-7 flex flex-wrap items-center gap-3 rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-4 no-print">
            {item.research.pdfUrl && (
              <a
                href={item.research.pdfUrl}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-[#242420] px-4 py-2 text-xs font-medium text-[#FDFCF9] hover:bg-[#9B482C]"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF ({item.research.version || "v1.0"})
              </a>
            )}
            {item.research.codeUrl && (
              <a
                href={item.research.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-4 py-2 text-xs font-medium text-[#242420] hover:border-[#9B482C]"
              >
                Source code
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {item.research.datasetUrl && (
              <a
                href={item.research.datasetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-4 py-2 text-xs font-medium text-[#242420] hover:border-[#9B482C]"
              >
                Dataset
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}

        {/* Cover image */}
        {item.coverImage && (
          <figure className="mt-8 overflow-hidden rounded-2xl border border-[#E2DED5] bg-[#F7F5EF]">
            <div className="relative aspect-[16/8.5] w-full">
              <Image
                src={item.coverImage}
                alt={item.coverAlt || item.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1180px"
                className="object-cover"
              />
            </div>
            {item.coverAlt && (
              <figcaption className="border-t border-[#E2DED5] px-4 py-2.5 font-mono text-[11px] text-[#696960]">
                {item.coverAlt}
              </figcaption>
            )}
          </figure>
        )}

        {/* Main reading layout */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,760px)_280px] lg:justify-between">
          <div className="min-w-0">
            {/* AEO Direct Answer Box */}
            {item.directAnswer && (
              <div className="mb-8 rounded-2xl border border-[#E2DED5] bg-[#F4DD86]/28 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9B482C]">
                  Short Answer
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#242420]">
                  {item.directAnswer}
                </p>
              </div>
            )}

            {/* Research Abstract */}
            {item.type === "research" && item.research?.abstract && (
              <div className="mb-8 rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9B482C]">
                  Abstract
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#242420]">
                  {item.research.abstract}
                </p>
                {item.research.researchQuestion && (
                  <p className="mt-4 border-t border-[#E2DED5] pt-3 text-sm text-[#696960]">
                    <strong className="text-[#242420]">Research question:</strong>{" "}
                    {item.research.researchQuestion}
                  </p>
                )}
              </div>
            )}

            {/* Key Takeaways */}
            {item.keyTakeaways && item.keyTakeaways.length > 0 && (
              <div className="mb-8 rounded-2xl border border-[#E2DED5] bg-[#CDE5D5]/30 p-5">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#242420]">
                  <Sparkles className="h-3.5 w-3.5 text-[#9B482C]" />
                  Key Takeaways
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#242420]">
                  {item.keyTakeaways.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B482C]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <TableOfContents headings={headings} />

            {/* Prose */}
            <ArticleBody html={html} />

            {/* FAQs (AEO) */}
            {item.faqs && item.faqs.length > 0 && (
              <section className="mt-12 border-t border-[#E2DED5] pt-8">
                <h2 className="font-editorial text-3xl text-[#242420]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5 space-y-4">
                  {item.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-[#E2DED5] bg-[#F7F5EF] p-5"
                    >
                      <h3 className="text-base font-semibold text-[#242420]">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#696960]">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* References */}
            {item.references && item.references.length > 0 && (
              <section className="mt-12 border-t border-[#E2DED5] pt-8">
                <h2 className="font-editorial text-2xl text-[#242420]">
                  References &amp; Sources
                </h2>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[#696960]">
                  {item.references.map((ref) => (
                    <li key={ref.title}>
                      {ref.url ? (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#9B482C] underline underline-offset-2 hover:text-[#7F3921]"
                        >
                          {ref.title}
                        </a>
                      ) : (
                        <span>{ref.title}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Citation export */}
            {citations && (
              <section className="mt-12 border-t border-[#E2DED5] pt-8">
                <h2 className="mb-4 font-editorial text-2xl text-[#242420]">
                  Cite This Working Paper
                </h2>
                <CitationBox
                  bibtex={citations.bibtex}
                  apa={citations.apa}
                  plainText={citations.plainText}
                />
              </section>
            )}

            {/* Tags & AI disclosure */}
            <div className="mt-10 border-t border-[#E2DED5] pt-6">
              {item.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/topics/${tag.toLowerCase().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-")}`}
                      className="rounded-md border border-[#E2DED5] bg-[#F7F5EF] px-2.5 py-1 font-mono text-[11px] text-[#696960] hover:border-[#9B482C] hover:text-[#242420]"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              )}
              {item.aiDisclosure && (
                <p className="mt-4 text-xs text-[#696960]">
                  <strong className="text-[#242420]">Editorial note:</strong>{" "}
                  {item.aiDisclosure}
                </p>
              )}
            </div>

            {/* Previous / Next navigation */}
            {(previous || next) && (
              <div className="mt-10 grid gap-4 border-t border-[#E2DED5] pt-8 sm:grid-cols-2 no-print">
                {previous ? (
                  <Link
                    href={contentHref(previous.type, previous.slug)}
                    className="group rounded-xl border border-[#E2DED5] bg-[#F7F5EF] p-4 transition-colors hover:border-[#9B482C]"
                  >
                    <p className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#696960]">
                      <ArrowLeft className="h-3 w-3" />
                      Previous
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#242420] group-hover:text-[#9B482C]">
                      {previous.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}
                {next && (
                  <Link
                    href={contentHref(next.type, next.slug)}
                    className="group rounded-xl border border-[#E2DED5] bg-[#F7F5EF] p-4 text-right transition-colors hover:border-[#9B482C]"
                  >
                    <p className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#696960]">
                      Next
                      <ArrowRight className="h-3 w-3" />
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#242420] group-hover:text-[#9B482C]">
                      {next.title}
                    </p>
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            <TableOfContents headings={headings} />
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-14 border-t border-[#E2DED5] pt-10 no-print">
            <h2 className="font-editorial text-3xl text-[#242420]">
              Related Reading
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={contentHref(rel.type, rel.slug)}
                  className="group rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5 transition-colors hover:border-[#9B482C]"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">
                    {contentTypeLabel(rel.type)}
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl leading-tight text-[#242420] group-hover:text-[#9B482C]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#696960]">
                    {rel.summary}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
