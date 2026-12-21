"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Rss } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 px-3 pb-8 sm:px-6 sm:pb-12 no-print">
      <div className="mx-auto max-w-[1260px] rounded-3xl border border-[#E2DED5] bg-[#FDFCF9] px-6 py-10 shadow-[0_1px_2px_rgba(36,36,32,0.04)] sm:px-12 sm:py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#696960]">
              Digital Publication &amp; Knowledge Base
            </p>
            <h2 className="mt-2 font-editorial text-3xl text-[#242420]">
              Work by Pranav Jadhav
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#696960]">
              Documenting the process, not just the outcome. Notes, working
              papers, and engineering logs from building ML and software systems.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium">
              <a
                href={SITE_CONFIG.parentPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1.5 text-[#242420] transition-colors hover:border-[#9B482C] hover:text-[#9B482C]"
              >
                Main Portfolio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="/rss.xml"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1.5 text-[#696960] transition-colors hover:text-[#242420]"
              >
                <Rss className="h-3.5 w-3.5 text-[#9B482C]" />
                RSS Feed
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#696960]">
                Library
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#242420]">
                <li><Link href="/articles" className="hover:text-[#9B482C]">Articles</Link></li>
                <li><Link href="/research" className="hover:text-[#9B482C]">Research Papers</Link></li>
                <li><Link href="/notes" className="hover:text-[#9B482C]">Digital Garden</Link></li>
                <li><Link href="/experiments" className="hover:text-[#9B482C]">Experiments</Link></li>
                <li><Link href="/case-studies" className="hover:text-[#9B482C]">Case Studies</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#696960]">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#242420]">
                <li><Link href="/collections" className="hover:text-[#9B482C]">Collections</Link></li>
                <li><Link href="/topics" className="hover:text-[#9B482C]">Topics</Link></li>
                <li><Link href="/archive" className="hover:text-[#9B482C]">Archive</Link></li>
                <li><Link href="/library" className="hover:text-[#9B482C]">Reading List</Link></li>
                <li><Link href="/search" className="hover:text-[#9B482C]">Search</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#696960]">
                Connect &amp; Info
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#242420]">
                <li><Link href="/about" className="hover:text-[#9B482C]">About</Link></li>
                <li><Link href="/contact" className="hover:text-[#9B482C]">Contact</Link></li>
                <li><Link href="/editorial-policy" className="hover:text-[#9B482C]">Editorial Policy</Link></li>
                <li><Link href="/privacy" className="hover:text-[#9B482C]">Privacy</Link></li>
                <li><a href="/sitemap.xml" className="hover:text-[#9B482C]">Sitemap</a></li>
                <li><a href="/llms.txt" className="hover:text-[#9B482C]">llms.txt</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#E2DED5] pt-6 text-xs text-[#696960] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Pranav Jadhav. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href={SITE_CONFIG.author.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#242420]">GitHub</a>
            <a href={SITE_CONFIG.author.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#242420]">LinkedIn</a>
            <a href={SITE_CONFIG.author.huggingface} target="_blank" rel="noopener noreferrer" className="hover:text-[#242420]">Hugging Face</a>
            <Link href="/admin" className="text-[#696960]/70 hover:text-[#242420]">Editor</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
