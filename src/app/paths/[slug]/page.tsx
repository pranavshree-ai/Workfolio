import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { LEARNING_PATHS } from "@/data/learning-paths";
import { buildPageMetadata } from "@/lib/seo";
import { ProgressActions } from "@/components/ProgressActions";

export function generateStaticParams() {
  return LEARNING_PATHS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = LEARNING_PATHS.find((x) => x.slug === slug);
  if (!p) return {};
  return buildPageMetadata({
    title: `${p.title} — Learning Path`,
    description: p.subtitle,
    path: `/paths/${p.slug}`,
  });
}

export default async function PathDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const path = LEARNING_PATHS.find((x) => x.slug === slug);
  if (!path) notFound();

  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1000px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12">
        <Link
          href="/paths"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#696960] hover:text-[#9B482C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Learning Paths
        </Link>

        <header className="mt-4 border-b border-[#E2DED5] pb-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
              <span className="rounded px-2.5 py-0.5 text-[#242420]" style={{ backgroundColor: path.accentHex }}>
                {path.difficulty}
              </span>
              <span className="text-[#696960]">{path.estimatedHours}</span>
            </div>
            <ProgressActions href={`/paths/${path.slug}`} title={path.title} kind="path" />
          </div>
          <h1 className="mt-3 font-editorial text-4xl text-[#242420] sm:text-5xl">
            {path.title}
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] text-[#696960]">
            {path.subtitle}
          </p>
        </header>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">Prerequisites</p>
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-[#696960]">
              {path.prerequisites.map((pre) => <li key={pre}>{pre}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">Learning Objectives</p>
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-[#696960]">
              {path.objectives.map((obj) => <li key={obj}>{obj}</li>)}
            </ul>
          </div>
        </div>

        <section className="mt-10 space-y-6">
          <h2 className="font-editorial text-3xl text-[#242420]">Chapters &amp; Lessons</h2>
          {path.chapters.map((chapter) => (
            <div key={chapter.title} className="rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-5">
              <h3 className="text-base font-semibold text-[#242420]">{chapter.title}</h3>
              <ul className="mt-3 divide-y divide-[#E2DED5]">
                {chapter.lessons.map((lesson) => {
                  const isExt = lesson.kind === "external";
                  return (
                    <li key={lesson.id}>
                      {isExt ? (
                        <a
                          href={lesson.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-3 py-3 text-sm text-[#242420] hover:text-[#9B482C]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <ExternalLink className="h-3.5 w-3.5 text-[#9B482C]" />
                            {lesson.title}
                          </span>
                          <span className="font-mono text-[11px] text-[#696960]">External · {lesson.duration}</span>
                        </a>
                      ) : (
                        <Link
                          href={lesson.href}
                          className="flex items-center justify-between gap-3 py-3 text-sm text-[#242420] hover:text-[#9B482C]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <BookOpen className="h-3.5 w-3.5 text-[#9B482C]" />
                            {lesson.title}
                          </span>
                          <span className="font-mono text-[11px] capitalize text-[#696960]">{lesson.kind} · {lesson.duration}</span>
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-10 rounded-2xl border border-[#E2DED5] bg-[#F4DD86]/30 p-6">
          <h2 className="font-editorial text-2xl text-[#242420]">Practice Exercises</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[#242420]/85">
            {path.exercises.map((ex) => <li key={ex}>{ex}</li>)}
          </ol>
          <a
            href={path.externalRef.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B482C] hover:underline"
          >
            Recommended companion: {path.externalRef.label}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </section>
      </div>
    </div>
  );
}
