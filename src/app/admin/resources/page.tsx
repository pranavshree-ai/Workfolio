import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getStoredResources } from "@/lib/studio-store";
import { AdminResourcesManager } from "@/components/AdminResourcesManager";

export default async function AdminResourcesPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  const resources = getStoredResources();

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10 space-y-6">
      <h1 className="font-editorial text-4xl text-[#242420]">Resources Manager ({resources.length})</h1>
      <AdminResourcesManager initial={resources} />
    </div>
  );
}
