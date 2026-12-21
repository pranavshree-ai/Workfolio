import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getStoredLearningPaths } from "@/lib/studio-store";
import { AdminPathsManager } from "@/components/AdminPathsManager";

export default async function AdminPathsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  const paths = getStoredLearningPaths();

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10 space-y-6">
      <h1 className="font-editorial text-4xl text-[#242420]">Learning Paths Manager</h1>
      <AdminPathsManager initial={paths} />
    </div>
  );
}
