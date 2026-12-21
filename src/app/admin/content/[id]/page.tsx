import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getContentById } from "@/lib/content";
import { ContentEditor } from "@/components/ContentEditor";

export default async function AdminEditContentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const { id } = await params;
  const item = getContentById(decodeURIComponent(id));
  if (!item) notFound();

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10">
      <h1 className="mb-6 font-editorial text-4xl text-[#242420]">Edit Publication</h1>
      <ContentEditor mode="edit" initial={item} />
    </div>
  );
}
