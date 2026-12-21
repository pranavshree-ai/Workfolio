import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";
import { PLAYGROUNDS } from "@/data/playgrounds";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Visual Learning Playgrounds",
  description:
    "Interactive educational simulations for cosine similarity, gradient descent, linear regression, embeddings, k-means, neural nets, tokenization, RAG, attention, and probability.",
  path: "/playgrounds",
});

export default function PlaygroundsPage() {
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1260px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="max-w-2xl border-b border-[#E2DED5] pb-8">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            <FlaskConical className="h-3.5 w-3.5" />
            Visual Learning · 10 Interactive Labs
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-[#242420] sm:text-[56px]">
            Playgrounds
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#696960]">
            Simplified educational simulations built to sharpen intuition around the
            math and mechanics behind AI and machine learning systems.
          </p>
        </header>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLAYGROUNDS.map((pg) => (
            <Link
              key={pg.slug}
              href={`/playgrounds/${pg.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#242420]/10 p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-16px_rgba(36,36,32,0.18)]"
              style={{ backgroundColor: pg.accentHex }}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#242420]/70">
                  <span>{pg.category}</span>
                  <span>{pg.difficulty}</span>
                </div>
                <h2 className="mt-3 font-editorial text-2xl leading-tight text-[#242420]">
                  {pg.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#242420]/80">
                  {pg.summary}
                </p>
                <p className="mt-3 rounded-lg bg-[#FDFCF9]/75 px-2.5 py-1.5 font-mono text-[11px] text-[#242420]">
                  {pg.formula}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#242420]">
                Open lab
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
