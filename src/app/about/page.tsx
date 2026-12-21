import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { buildPageMetadata, personJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildPageMetadata({
  title: "About Pranav Jadhav",
  description:
    "Verified background, engineering focus, education, and work experience of Pranav Jadhav — Production ML & LLMOps Engineer.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <JsonLd data={personJsonLd()} />
      <div className="editorial-sheet mx-auto max-w-[1000px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="grid items-center gap-8 border-b border-[#E2DED5] pb-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="mx-auto max-w-[260px] -rotate-1 rounded-xl border border-[#E2DED5] bg-[#FDFCF9] p-3 shadow-[0_12px_24px_-12px_rgba(36,36,32,0.18)]">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-lg">
                <Image
                  src={SITE_CONFIG.author.photo}
                  alt={SITE_CONFIG.author.name}
                  fill
                  priority
                  sizes="260px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 text-center font-handwritten text-xl text-[#242420]">
                {SITE_CONFIG.author.location}
              </p>
            </div>
          </div>

          <div className="md:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
              Author Profile
            </p>
            <h1 className="mt-2 font-editorial text-5xl text-[#242420]">
              {SITE_CONFIG.author.name}
            </h1>
            <p className="mt-1 font-mono text-xs text-[#696960]">
              {SITE_CONFIG.author.role}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#696960]">
              {SITE_CONFIG.author.bio}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-medium">
              <a
                href={SITE_CONFIG.parentPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl bg-[#242420] px-4 py-2 text-[#FDFCF9] hover:bg-[#9B482C]"
              >
                Main Portfolio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.author.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#E2DED5] bg-[#F7F5EF] px-4 py-2 text-[#242420]"
              >
                GitHub
              </a>
              <a
                href={SITE_CONFIG.author.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#E2DED5] bg-[#F7F5EF] px-4 py-2 text-[#242420]"
              >
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.author.huggingface}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#E2DED5] bg-[#F7F5EF] px-4 py-2 text-[#242420]"
              >
                Hugging Face
              </a>
            </div>
          </div>
        </header>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="font-editorial text-3xl text-[#242420]">Experience</h2>
            <div className="mt-4 rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">
                {SITE_CONFIG.author.experience.period} · {SITE_CONFIG.author.experience.location}
              </p>
              <h3 className="mt-1.5 text-base font-semibold text-[#242420]">
                {SITE_CONFIG.author.experience.role}
              </h3>
              <p className="text-sm text-[#696960]">
                {SITE_CONFIG.author.experience.company}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#696960]">
                {SITE_CONFIG.author.experience.summary}
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-editorial text-3xl text-[#242420]">Education</h2>
            <div className="mt-4 space-y-4">
              {SITE_CONFIG.author.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">
                    {edu.period}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[#242420]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-[#696960]">{edu.institution}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-10 rounded-2xl border border-[#E2DED5] bg-[#F4DD86]/30 p-6">
          <h2 className="font-editorial text-2xl text-[#242420]">
            Why this publication exists
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#242420]/85">
            Resumes compress months of debugging, trade-offs, and false starts into
            three bullet points. <strong>Work by Pranav Jadhav</strong> is a living
            record of the engineering decisions, working papers, and learning notes
            behind the systems I build — kept honest about limitations and updated as
            understanding evolves.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium">
            <Link href="/editorial-policy" className="text-[#9B482C] underline underline-offset-4">
              Editorial &amp; corrections policy
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-1 text-[#242420] underline underline-offset-4">
              <Mail className="h-3.5 w-3.5" />
              Get in touch
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
