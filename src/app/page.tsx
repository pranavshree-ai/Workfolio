import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Cpu,
  Database,
  FileText,
  FlaskConical,
  Gauge,
  Grid2x2,
  Layers,
  LineChart,
  Map,
  Network,
  NotebookPen,
  Sigma,
  Sparkles,
  Terminal,
} from "lucide-react";
import { getAllContent, getFeaturedContent } from "@/lib/content";
import { LEARNING_TOPICS } from "@/data/learning-topics";
import { LEARNING_PATHS } from "@/data/learning-paths";
import { PLAYGROUNDS } from "@/data/playgrounds";
import { CURATED_RESOURCES } from "@/data/resources";
import { GLOSSARY_ENTRIES } from "@/data/glossary";
import { SITE_CONFIG } from "@/lib/site";
import { websiteJsonLd } from "@/lib/seo";
import { contentHref, contentTypeLabel, formatDate, noteColorHex, slugify } from "@/lib/utils";
import { JsonLd } from "@/components/JsonLd";
import { SpatialHero } from "@/components/SpatialHero";
import { ResearchShowcase } from "@/components/ResearchShowcase";
import { ContinueLearning } from "@/components/ContinueLearning";
import { ResourcesExplorer } from "@/components/ResourcesExplorer";

export const dynamic = "force-static";

function TopicIcon({ kind }: { kind: (typeof LEARNING_TOPICS)[number]["kind"] }) {
  const cls = "h-4 w-4 text-[#242420]/75";
  switch (kind) {
    case "brain": return <Brain className={cls} />;
    case "chart": return <LineChart className={cls} />;
    case "layers": return <Layers className={cls} />;
    case "code": return <Terminal className={cls} />;
    case "spark": return <Sparkles className={cls} />;
    case "database": return <Database className={cls} />;
    case "grid": return <Grid2x2 className={cls} />;
    case "sigma": return <Sigma className={cls} />;
    case "terminal": return <Terminal className={cls} />;
    case "network": return <Network className={cls} />;
    case "cpu": return <Cpu className={cls} />;
    case "gauge": return <Gauge className={cls} />;
  }
}

export default function HomePage() {
  const allPublished = getAllContent({ includeDrafts: false });
  const featured = getFeaturedContent();
  const latestSidebar = allPublished
    .filter((item) => item.id !== featured?.id)
    .slice(0, 5);
  const researchPapers = getAllContent({ type: "research", includeDrafts: false });
  const notes = getAllContent({ type: "note", includeDrafts: false }).slice(0, 6);

  // Derive genuine live counts per topic from actual published content
  const topicsWithCounts = LEARNING_TOPICS.map((topic) => {
    const matchSet = new Set(topic.matchSlugs);
    const matchingCount = allPublished.filter(
      (item) =>
        matchSet.has(item.categorySlug) ||
        item.tags.some((t) => matchSet.has(slugify(t)))
    ).length;
    return { ...topic, count: matchingCount };
  });

  return (
    <div className="px-3 py-5 sm:px-6 sm:py-7">
      <JsonLd data={websiteJsonLd()} />

      <div className="editorial-sheet mx-auto max-w-[1260px] overflow-hidden rounded-3xl">
        {/* PRESERVED HERO — Exact approved component, untouched */}
        <SpatialHero publishedCount={allPublished.length} />

        <div className="px-5 pb-12 sm:px-10 lg:px-14">
          {/* SECTION 1 — Start Learning (12 illustrated topic cards with real counts) */}
          <section className="border-b border-[#E2DED5] py-14" aria-labelledby="start-learning-heading">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
                  Interactive Knowledge Base
                </p>
                <h2 id="start-learning-heading" className="mt-1 font-editorial text-4xl text-[#242420] sm:text-5xl">
                  Start learning
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 font-mono text-[11px] text-[#696960]">
                <Link href="/glossary" className="hover:text-[#9B482C] underline underline-offset-4">
                  {GLOSSARY_ENTRIES.length} Glossary terms
                </Link>
                <span>·</span>
                <Link href="/playgrounds" className="hover:text-[#9B482C] underline underline-offset-4">
                  {PLAYGROUNDS.length} Playgrounds
                </Link>
                <span>·</span>
                <Link href="/paths" className="hover:text-[#9B482C] underline underline-offset-4">
                  {LEARNING_PATHS.length} Roadmaps
                </Link>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {topicsWithCounts.map((topic) => (
                <Link
                  key={topic.slug}
                  href={topic.fallbackHref}
                  className="group flex flex-col justify-between rounded-2xl border border-[#242420]/10 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-14px_rgba(36,36,32,0.18)]"
                  style={{ backgroundColor: topic.bgHex }}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FDFCF9]/75 border border-[#242420]/10">
                        <TopicIcon kind={topic.kind} />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#242420]/70">
                        {topic.count} {topic.count === 1 ? "entry" : "entries"}
                      </span>
                    </div>
                    <h3 className="mt-4 font-editorial text-2xl leading-tight text-[#242420]">
                      {topic.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#242420]/80">
                      {topic.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#242420]/75">
                    Explore topic
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* SECTION 2 — Featured Learning Material (65% / 35% editorial layout) */}
          {featured && (
            <section className="border-b border-[#E2DED5] py-14" aria-labelledby="featured-heading">
              <div className="mb-7 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
                    Editorial Highlight
                  </p>
                  <h2 id="featured-heading" className="mt-1 font-editorial text-4xl text-[#242420]">
                    Featured learning material
                  </h2>
                </div>
                <Link href="/articles" className="text-xs font-medium text-[#9B482C] hover:underline">
                  All articles →
                </Link>
              </div>

              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <Link
                    href={contentHref(featured.type, featured.slug)}
                    className="group relative block overflow-hidden rounded-2xl border border-[#E2DED5] bg-[#242420]"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      {featured.coverImage && (
                        <Image
                          src={featured.coverImage}
                          alt={featured.coverAlt || featured.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 760px"
                          className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      )}
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1f1e1a]/92 via-[#1f1e1a]/45 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#F4DD86]">
                          <span>{featured.category}</span>
                          <span className="text-[#FDFCF9]/50">•</span>
                          <span className="text-[#FDFCF9]/90">Intermediate</span>
                          <span className="text-[#FDFCF9]/50">•</span>
                          <span className="text-[#FDFCF9]/85">{featured.readingTime}</span>
                        </div>
                        <h3 className="mt-2.5 max-w-2xl font-editorial text-3xl leading-[1.08] text-[#FDFCF9] sm:text-4xl">
                          {featured.title}
                        </h3>
                        <p className="mt-2 hidden max-w-xl text-sm text-[#FDFCF9]/80 sm:block">
                          {featured.summary}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#FDFCF9] underline decoration-[#F4DD86]/70 underline-offset-4">
                          Read guide <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="flex flex-col lg:col-span-4">
                  <div className="flex items-center justify-between border-b border-[#E2DED5] pb-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#696960]">
                      Latest Material
                    </p>
                    <Link href="/archive" className="text-xs font-medium text-[#9B482C] hover:underline">
                      Archive →
                    </Link>
                  </div>
                  <ul className="divide-y divide-[#E2DED5]">
                    {latestSidebar.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={contentHref(item.type, item.slug)}
                          className="group flex items-start gap-3.5 py-4"
                        >
                          <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E2DED5] bg-[#F7F5EF]">
                            {item.coverImage ? (
                              <Image src={item.coverImage} alt={item.coverAlt || item.title} fill sizes="64px" className="object-cover" />
                            ) : (
                              <div className="flex h-full items-center justify-center text-[#696960]">
                                <FileText className="h-4 w-4" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">
                              {contentTypeLabel(item.type)} · {item.readingTime}
                            </p>
                            <h4 className="mt-1 line-clamp-2 text-[14px] font-medium leading-snug text-[#242420] group-hover:text-[#9B482C]">
                              {item.title}
                            </h4>
                            <time dateTime={item.date} className="mt-1 block font-mono text-[10px] text-[#696960]">
                              {formatDate(item.date)}
                            </time>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* SECTION 3 — Learning Paths */}
          <section className="border-b border-[#E2DED5] py-14" aria-labelledby="paths-heading">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
                  <Map className="h-3.5 w-3.5" />
                  Structured Roadmaps
                </p>
                <h2 id="paths-heading" className="mt-1 font-editorial text-4xl text-[#242420]">
                  Learning paths
                </h2>
              </div>
              <Link href="/paths" className="inline-flex items-center gap-1 text-sm font-medium text-[#242420] hover:text-[#9B482C]">
                View all roadmaps <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {LEARNING_PATHS.map((path) => {
                const lessonCount = path.chapters.reduce((s, c) => s + c.lessons.length, 0);
                return (
                  <Link
                    key={path.slug}
                    href={`/paths/${path.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-6 transition-all hover:-translate-y-0.5 hover:border-[#9B482C]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#242420]" style={{ backgroundColor: path.accentHex }}>
                          {path.difficulty}
                        </span>
                        <span className="font-mono text-[11px] text-[#696960]">{path.estimatedHours}</span>
                      </div>
                      <h3 className="mt-3 font-editorial text-2xl text-[#242420] group-hover:text-[#9B482C]">
                        {path.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#696960]">{path.subtitle}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#E2DED5] pt-3 font-mono text-[10px] uppercase tracking-wider text-[#696960]">
                      <span>{path.chapters.length} chapters · {lessonCount} lessons</span>
                      <span className="text-[#242420] group-hover:text-[#9B482C]">Open →</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* SECTION 4 — Visual Learning Playgrounds */}
          <section className="my-14 rounded-3xl border border-[#E2DED5] bg-[#F7F5EF] paper-texture px-6 py-12 sm:px-10" aria-labelledby="visual-heading">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
                  <FlaskConical className="h-3.5 w-3.5" />
                  Interactive Simulations
                </p>
                <h2 id="visual-heading" className="mt-1 font-editorial text-4xl text-[#242420]">
                  Visual learning
                </h2>
              </div>
              <Link href="/playgrounds" className="inline-flex items-center gap-1 text-sm font-medium text-[#242420] hover:text-[#9B482C]">
                Open all {PLAYGROUNDS.length} labs <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {PLAYGROUNDS.map((pg) => (
                <Link
                  key={pg.slug}
                  href={`/playgrounds/${pg.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#242420]/10 p-4 transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_22px_-12px_rgba(36,36,32,0.2)]"
                  style={{ backgroundColor: pg.accentHex }}
                >
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-[#242420]/70">
                      {pg.difficulty}
                    </p>
                    <h3 className="mt-2 font-editorial text-xl leading-tight text-[#242420]">
                      {pg.title}
                    </h3>
                  </div>
                  <span className="mt-4 font-mono text-[10px] text-[#242420]/80 underline underline-offset-4">
                    Launch lab →
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* SECTION 5 — Research Library */}
          <section className="rounded-3xl border border-[#E2DED5] bg-[#FDFCF9] px-6 py-12 sm:px-10" aria-labelledby="research-heading">
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
                  Working Papers &amp; Technical Reports
                </p>
                <h2 id="research-heading" className="mt-1 font-editorial text-4xl text-[#242420]">
                  Research library
                </h2>
              </div>
              <Link href="/research" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242420] hover:text-[#9B482C]">
                Browse all papers <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ResearchShowcase papers={researchPapers} />
          </section>

          {/* SECTION 6 — Engineering Notebook (Scrapbook sticky notes) */}
          <section className="border-t border-[#E2DED5] py-14 mt-10" aria-labelledby="notes-heading">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
                  <NotebookPen className="h-3.5 w-3.5" />
                  Digital Garden
                </p>
                <h2 id="notes-heading" className="mt-1 font-editorial text-4xl text-[#242420]">
                  Engineering notebook
                </h2>
              </div>
              <Link href="/notes" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242420] hover:text-[#9B482C]">
                View all notes <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {notes.map((note, idx) => {
                const rotations = ["-1.1deg", "0.8deg", "-0.6deg", "1deg", "-0.8deg", "0.7deg"];
                return (
                  <Link
                    key={note.id}
                    href={`/notes/${note.slug}`}
                    className="group relative rounded-xl border border-[#242420]/10 p-5 shadow-[0_2px_4px_rgba(36,36,32,0.06),0_12px_20px_-12px_rgba(36,36,32,0.16)] transition-all duration-300 hover:rotate-0 hover:-translate-y-1"
                    style={{
                      backgroundColor: noteColorHex(note.noteColor),
                      transform: `rotate(${rotations[idx % rotations.length]})`,
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#242420]/65">
                      <span>{note.noteMaturity || "note"} · {note.category}</span>
                      <time dateTime={note.date}>{formatDate(note.date)}</time>
                    </div>
                    <h3 className="mt-3 font-editorial text-2xl leading-tight text-[#242420]">
                      {note.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#242420]/80">
                      {note.summary}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* SECTION 7 — Curated Resources */}
          <section className="border-t border-[#E2DED5] py-14" aria-labelledby="resources-heading">
            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
                  <BookOpen className="h-3.5 w-3.5" />
                  Verified External Sources
                </p>
                <h2 id="resources-heading" className="mt-1 font-editorial text-4xl text-[#242420]">
                  Curated resources
                </h2>
              </div>
              <Link href="/library" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242420] hover:text-[#9B482C]">
                View all {CURATED_RESOURCES.length} resources <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ResourcesExplorer resources={CURATED_RESOURCES} limit={6} />
          </section>

          {/* SECTION 8 — Continue Learning (Local browser progress) */}
          <section className="border-t border-[#E2DED5] py-14">
            <ContinueLearning />
          </section>

          {/* SECTION 9 — Author bio */}
          <section className="border-t border-[#E2DED5] pt-14" aria-labelledby="author-heading">
            <div className="grid items-center gap-8 rounded-3xl border border-[#E2DED5] bg-[#F7F5EF] p-6 sm:p-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <div className="mx-auto max-w-[260px] -rotate-2 rounded-xl border border-[#E2DED5] bg-[#FDFCF9] p-3 shadow-[0_14px_28px_-14px_rgba(36,36,32,0.2)]">
                  <div className="relative aspect-[4/4.3] overflow-hidden rounded-lg bg-[#F0EBE1]">
                    <Image src={SITE_CONFIG.author.photo} alt={SITE_CONFIG.author.name} fill sizes="260px" className="object-cover" />
                  </div>
                  <p className="mt-2.5 text-center font-handwritten text-xl text-[#242420]">
                    Pranav Jadhav — Pune, IN
                  </p>
                </div>
              </div>
              <div className="md:col-span-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">About the Author</p>
                <h2 id="author-heading" className="mt-1 font-editorial text-4xl text-[#242420]">{SITE_CONFIG.author.name}</h2>
                <p className="mt-1 font-mono text-xs text-[#696960]">{SITE_CONFIG.author.role} · MCA Candidate</p>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#696960]">{SITE_CONFIG.author.bio}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium">
                  <Link href="/about" className="rounded-xl bg-[#242420] px-4 py-2 text-[#FDFCF9] hover:bg-[#9B482C]">More about me</Link>
                  <a href={SITE_CONFIG.parentPortfolioUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-4 py-2 text-[#242420] hover:border-[#9B482C]">
                    Main Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a href={SITE_CONFIG.author.github} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-4 py-2 text-[#696960] hover:text-[#242420]">GitHub</a>
                  <a href={SITE_CONFIG.author.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-4 py-2 text-[#696960] hover:text-[#242420]">LinkedIn</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
