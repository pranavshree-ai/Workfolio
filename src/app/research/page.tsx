import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";
import { getAllContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Research Library",
  description:
    "Working papers, technical reports, and research summaries by Pranav Jadhav — clearly distinguishing preprints from peer-reviewed work.",
  path: "/research",
});

export default function ResearchPage() {
  const papers = getAllContent({ type: "research", includeDrafts: false });

  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1260px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="max-w-3xl border-b border-[#E2DED5] pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            Research Library · Working Papers &amp; Reports
          </p>
          <h1 className="mt-2 font-editorial text-5xl leading-[1.06] text-[#242420] sm:text-[56px]">
            Research
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#696960]">
            Structured working papers, technical reports, and research summaries.
            All items below are explicitly labeled as unpublished engineering
            preprints or working papers rather than peer-reviewed publications.
          </p>
        </header>

        <div className="mt-10 space-y-6">
          {papers.map((paper) => (
            <article
              key={paper.id}
              className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-6 transition-colors hover:border-[#9B482C] sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#D8C7ED]/70 px-2.5 py-0.5 font-mono text-[11px] text-[#242420]">
                  <FileText className="h-3.5 w-3.5" />
                  {paper.research?.statusLabel || "Working Paper · Not peer-reviewed"}
                </span>
                {paper.research?.version && (
                  <span className="rounded-md border border-[#E2DED5] bg-[#FDFCF9] px-2 py-0.5 font-mono text-[11px] text-[#696960]">
                    {paper.research.version}
                  </span>
                )}
                <span className="font-mono text-[11px] text-[#696960]">
                  {formatDate(paper.date)}
                </span>
              </div>

              <h2 className="mt-4 font-editorial text-3xl leading-tight text-[#242420] sm:text-4xl">
                <Link
                  href={`/research/${paper.slug}`}
                  className="hover:text-[#9B482C]"
                >
                  {paper.title}
                </Link>
              </h2>

              <p className="mt-2 font-mono text-xs text-[#696960]">
                {paper.research?.authors?.join(", ") || "Pranav Jadhav"}
              </p>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#696960]">
                {paper.research?.abstract || paper.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/research/${paper.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#242420] px-4 py-2 text-xs font-medium text-[#FDFCF9] hover:bg-[#9B482C]"
                >
                  Read HTML version
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {paper.research?.pdfUrl && (
                  <a
                    href={paper.research.pdfUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-4 py-2 text-xs font-medium text-[#242420] hover:border-[#9B482C]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
