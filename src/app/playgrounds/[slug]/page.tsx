import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PLAYGROUNDS } from "@/data/playgrounds";
import { buildPageMetadata } from "@/lib/seo";
import { PlaygroundRenderer } from "@/components/PlaygroundRenderer";

export function generateStaticParams() {
  return PLAYGROUNDS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pg = PLAYGROUNDS.find((p) => p.slug === slug);
  if (!pg) return {};
  return buildPageMetadata({
    title: `${pg.title} — Visual Learning Lab`,
    description: pg.summary,
    path: `/playgrounds/${pg.slug}`,
  });
}

export default async function PlaygroundDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pg = PLAYGROUNDS.find((p) => p.slug === slug);
  if (!pg) notFound();

  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1040px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12">
        <Link
          href="/playgrounds"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#696960] hover:text-[#9B482C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Playgrounds
        </Link>

        <header className="mt-4 border-b border-[#E2DED5] pb-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
            <span className="rounded px-2 py-0.5 text-[#242420]" style={{ backgroundColor: pg.accentHex }}>
              {pg.category}
            </span>
            <span className="text-[#696960]">{pg.difficulty}</span>
            <span className="rounded border border-[#E2DED5] bg-[#F7F5EF] px-2 py-0.5 text-[#9B482C]">
              Simplified educational simulation
            </span>
          </div>
          <h1 className="mt-3 font-editorial text-4xl text-[#242420] sm:text-5xl">
            {pg.title}
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#696960]">
            {pg.summary}
          </p>
        </header>

        <div className="mt-8 rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5 sm:p-7">
          <PlaygroundRenderer slug={pg.slug} />
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">
              Mathematical Foundation
            </p>
            <p className="mt-2 font-mono text-sm text-[#242420]">{pg.formula}</p>
          </div>
          <div className="rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">
              Practical Application
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#696960]">
              {pg.practicalExample}
            </p>
          </div>
        </div>

        {pg.relatedHref && (
          <div className="mt-6">
            <Link
              href={pg.relatedHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9B482C] hover:underline"
            >
              Read related guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
