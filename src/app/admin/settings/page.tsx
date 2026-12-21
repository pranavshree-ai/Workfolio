import { redirect } from "next/navigation";
import { getAdminSession, isAdminAuthConfigured } from "@/lib/auth";
import { getRedirects } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site";
import { getDataMode } from "@/lib/supabase";

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const redirects = getRedirects();

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10 space-y-8">
      <h1 className="font-editorial text-4xl text-[#242420]">Settings &amp; Environment</h1>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5 text-sm">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">Content Backend</p>
          <p className="mt-1 font-medium text-[#242420]">Mode: {getDataMode()}</p>
          <p className="mt-1 text-xs text-[#696960]">
            Local MDX/Markdown mode is active until Supabase credentials are configured.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5 text-sm">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">Security &amp; SEO</p>
          <p className="mt-1 font-medium text-[#242420]">
            Admin Auth: {isAdminAuthConfigured() ? "Configured" : "Pending env vars"}
          </p>
          <p className="mt-1 text-xs text-[#696960]">
            Canonical URL: {SITE_CONFIG.url} · Preview noindex: {String(SITE_CONFIG.isPreview)}
          </p>
        </div>
      </div>

      <div>
        <h2 className="font-editorial text-2xl text-[#242420]">Slug Redirect Rules</h2>
        {redirects.length === 0 ? (
          <p className="mt-2 text-xs text-[#696960]">
            No redirects recorded yet. Changing a published slug in the editor automatically appends a permanent redirect rule here.
          </p>
        ) : (
          <ul className="mt-3 space-y-2 font-mono text-xs">
            {redirects.map((r) => (
              <li key={r.from} className="rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-2">
                {r.from} → {r.to} ({r.permanent ? "301" : "302"})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
