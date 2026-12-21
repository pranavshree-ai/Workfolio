import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAllContent, getRedirects } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site";

export default async function AdminSeoPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const all = getAllContent({ includeDrafts: true });
  const missingSummary = all.filter((i) => !i.summary || i.summary.length < 30);
  const redirects = getRedirects();

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10 space-y-8">
      <h1 className="font-editorial text-4xl text-[#242420]">SEO &amp; Metadata Audit</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5">
          <p className="font-mono text-[10px] uppercase text-[#696960]">Canonical Host</p>
          <p className="mt-1 text-sm font-medium text-[#242420]">{SITE_CONFIG.url}</p>
        </div>
        <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5">
          <p className="font-mono text-[10px] uppercase text-[#696960]">Short/Missing Summaries</p>
          <p className="mt-1 font-editorial text-3xl text-[#242420]">{missingSummary.length}</p>
        </div>
        <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5">
          <p className="font-mono text-[10px] uppercase text-[#696960]">Slug Redirects</p>
          <p className="mt-1 font-editorial text-3xl text-[#242420]">{redirects.length}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 text-xs font-mono">
        <a href="/sitemap.xml" className="rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1.5 hover:text-[#9B482C]">/sitemap.xml</a>
        <a href="/robots.txt" className="rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1.5 hover:text-[#9B482C]">/robots.txt</a>
        <a href="/rss.xml" className="rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1.5 hover:text-[#9B482C]">/rss.xml</a>
        <a href="/llms.txt" className="rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1.5 hover:text-[#9B482C]">/llms.txt</a>
      </div>
    </div>
  );
}
