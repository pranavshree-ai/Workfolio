import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getStoredGlossary } from "@/lib/studio-store";
import { AdminGlossaryManager } from "@/components/AdminGlossaryManager";

export default async function AdminGlossaryPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  const entries = getStoredGlossary();

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10 space-y-6">
      <h1 className="font-editorial text-4xl text-[#242420]">Glossary Manager ({entries.length})</h1>
      <AdminGlossaryManager initial={entries} />
    </div>
  );
}
