import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { ContentEditor } from "@/components/ContentEditor";

export default async function AdminNewContentPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10">
      <h1 className="mb-6 font-editorial text-4xl text-[#242420]">New Publication</h1>
      <ContentEditor mode="create" />
    </div>
  );
}
