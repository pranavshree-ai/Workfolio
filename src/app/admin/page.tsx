import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAllContent } from "@/lib/content";
import { LEARNING_PATHS } from "@/data/learning-paths";
import { PLAYGROUNDS } from "@/data/playgrounds";
import { GLOSSARY_ENTRIES } from "@/data/glossary";
import { CURATED_RESOURCES } from "@/data/resources";
import { getDataMode } from "@/lib/supabase";
import { contentTypeLabel, formatDate } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const items = getAllContent({ includeDrafts: true });
  const published = items.filter((i) => i.status === "published");
  const drafts = items.filter((i) => i.status === "draft");
  const research = items.filter((i) => i.type === "research");
  const missingSeo = items.filter((i) => !i.summary || i.summary.length < 30);
  const mode = getDataMode();

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DED5] pb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
            Work Studio · Backend: {mode}
          </p>
          <h1 className="mt-1 font-editorial text-4xl text-[#242420]">
            Publishing Dashboard
          </h1>
        </div>
        <Link
          href="/admin/content/new"
          className="rounded-xl bg-[#242420] px-4 py-2 text-xs font-medium text-[#FDFCF9] hover:bg-[#9B482C]"
        >
          + New Publication
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total content files", value: items.length, bg: "#F7F5EF" },
          { label: "Published entries", value: published.length, bg: "#CDE5D5" },
          { label: "Draft outlines", value: drafts.length, bg: "#F4DD86" },
          { label: "Research papers", value: research.length, bg: "#D8C7ED" },
          { label: "Learning paths", value: LEARNING_PATHS.length, bg: "#C8DFEE" },
          { label: "Visual playgrounds", value: PLAYGROUNDS.length, bg: "#F2C9AA" },
          { label: "Glossary terms", value: GLOSSARY_ENTRIES.length, bg: "#F7F5EF" },
          { label: "Verified resources", value: CURATED_RESOURCES.length, bg: "#CDE5D5" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-[#242420]/10 p-5" style={{ backgroundColor: stat.bg }}>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#242420]/70">{stat.label}</p>
            <p className="mt-2 font-editorial text-4xl text-[#242420]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5 text-xs">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">Content Health Check (Real Scan)</p>
        <p className="mt-2 text-[#242420]">
          Entries missing substantial summary metadata: <strong>{missingSeo.length}</strong> · Drafts requiring editorial review: <strong>{drafts.length}</strong> · Analytics: <em>Not connected (no fabricated metrics displayed).</em>
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-2xl text-[#242420]">Recent Content Activity</h2>
          <Link href="/admin/content" className="text-xs font-medium text-[#9B482C] hover:underline">Manage all →</Link>
        </div>
        <ul className="mt-4 divide-y divide-[#E2DED5] rounded-2xl border border-[#E2DED5] bg-[#FDFCF9]">
          {items.slice(0, 10).map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#242420]">{item.title}</p>
                <p className="font-mono text-[10px] text-[#696960]">
                  {contentTypeLabel(item.type)} · {item.wordCount} words · {formatDate(item.updated || item.date)}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${item.status === "published" ? "bg-[#CDE5D5]" : "bg-[#F4DD86]"}`}>
                  {item.status}
                </span>
                <Link href={`/admin/preview/${encodeURIComponent(item.id)}`} className="text-xs text-[#696960] hover:text-[#242420]">
                  Preview
                </Link>
                <Link href={`/admin/content/${encodeURIComponent(item.id)}`} className="text-xs font-medium text-[#9B482C] hover:underline">
                  Edit
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
