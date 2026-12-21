import Link from "next/link";
import { ArrowRight, Map } from "lucide-react";
import { getStoredLearningPaths } from "@/lib/studio-store";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Learning Paths",
  description:
    "Six structured roadmaps covering Python, Mathematics for AI, Machine Learning, LLM Engineering, RAG Applications, and Software Engineering.",
  path: "/paths",
});

export default function PathsPage() {
  const paths = getStoredLearningPaths();
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1260px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="max-w-2xl border-b border-[#E2DED5] pb-8">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            <Map className="h-3.5 w-3.5" />
            Structured Roadmaps
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-[#242420] sm:text-[56px]">
            Learning paths
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#696960]">
            Ordered chapters combining internal articles, notes, interactive visual
            labs, and verified external courses.
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paths.map((path) => {
            const lessonCount = path.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
            return (
              <Link
                key={path.slug}
                href={`/paths/${path.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#242420]/10 p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-16px_rgba(36,36,32,0.18)]"
                style={{ backgroundColor: path.accentHex }}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#242420]/70">
                    <span>{path.difficulty}</span>
                    <span>{path.estimatedHours}</span>
                  </div>
                  <h2 className="mt-3 font-editorial text-3xl leading-tight text-[#242420]">
                    {path.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#242420]/80">
                    {path.subtitle}
                  </p>
                  <p className="mt-4 font-mono text-[11px] text-[#242420]/75">
                    {path.chapters.length} chapters · {lessonCount} linked lessons
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#242420]">
                  Start roadmap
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
