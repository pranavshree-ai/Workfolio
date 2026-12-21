import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { PLAYGROUNDS } from "@/data/playgrounds";

export default async function AdminPlaygroundsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10">
      <h1 className="font-editorial text-4xl text-[#242420]">Visual Playgrounds</h1>
      <p className="mt-2 text-sm text-[#696960]">
        Approved interactive simulation modules (no arbitrary executable JS allowed via CMS).
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PLAYGROUNDS.map((pg) => (
          <div key={pg.slug} className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5">
            <p className="font-mono text-[10px] uppercase text-[#9B482C]">{pg.category} · {pg.difficulty}</p>
            <h2 className="mt-1 font-editorial text-2xl text-[#242420]">{pg.title}</h2>
            <p className="mt-2 font-mono text-[11px] text-[#696960]">{pg.formula}</p>
            <Link href={`/playgrounds/${pg.slug}`} className="mt-3 inline-block text-xs font-medium text-[#9B482C] hover:underline">Open lab →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
