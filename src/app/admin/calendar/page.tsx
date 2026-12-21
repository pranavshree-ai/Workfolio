import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAllContent } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export default async function AdminCalendarPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const drafts = getAllContent({ includeDrafts: true }).filter((i) => i.status === "draft");

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10 space-y-6">
      <h1 className="font-editorial text-4xl text-[#242420]">Publishing Calendar</h1>
      <p className="text-sm text-[#696960]">
        Automatic cron-based scheduling requires a persistent database + Vercel Schedules/Cron job. Currently listing active draft outlines awaiting editorial review.
      </p>
      <ul className="divide-y divide-[#E2DED5] rounded-2xl border border-[#E2DED5] bg-[#FDFCF9]">
        {drafts.map((d) => (
          <li key={d.id} className="flex items-center justify-between px-5 py-3.5 text-sm">
            <span className="font-medium text-[#242420]">{d.title}</span>
            <span className="font-mono text-xs text-[#696960]">Drafted {formatDate(d.date)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
