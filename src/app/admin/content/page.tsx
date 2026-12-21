import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAllContent } from "@/lib/content";
import { contentTypeLabel, formatDate } from "@/lib/utils";

export default async function AdminContentPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const items = getAllContent({ includeDrafts: true });

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DED5] pb-5">
        <h1 className="font-editorial text-4xl text-[#242420]">All Content</h1>
        <Link
          href="/admin/content/new"
          className="rounded-xl bg-[#242420] px-4 py-2 text-xs font-medium text-[#FDFCF9] hover:bg-[#9B482C]"
        >
          + New Entry
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E2DED5] font-mono text-[10px] uppercase tracking-wider text-[#696960]">
              <th className="py-3 pr-4">Title</th>
              <th className="py-3 pr-4">Type</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 pr-4">Updated</th>
              <th className="py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2DED5]">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="py-3.5 pr-4 font-medium text-[#242420]">{item.title}</td>
                <td className="py-3.5 pr-4 text-xs text-[#696960]">{contentTypeLabel(item.type)}</td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                      item.status === "published" ? "bg-[#CDE5D5]" : "bg-[#F4DD86]"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="py-3.5 pr-4 font-mono text-xs text-[#696960]">
                  {formatDate(item.updated || item.date)}
                </td>
                <td className="py-3.5 text-right">
                  <Link
                    href={`/admin/content/${encodeURIComponent(item.id)}`}
                    className="text-xs font-medium text-[#9B482C] hover:underline"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
