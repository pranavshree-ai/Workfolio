import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getContentById } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { ArticleBody } from "@/components/ArticleBody";

export default async function AdminPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const { id } = await params;
  const item = getContentById(decodeURIComponent(id));
  if (!item) notFound();

  const { html } = await renderMarkdown(item.content);

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2DED5] bg-[#F4DD86]/45 px-4 py-2.5 text-xs">
        <span className="font-mono uppercase tracking-wider text-[#242420]">
          Secure Admin Preview · Status: {item.status} (noindex)
        </span>
        <Link
          href={`/admin/content/${encodeURIComponent(item.id)}`}
          className="font-medium text-[#9B482C] hover:underline"
        >
          ← Back to Editor
        </Link>
      </div>
      <h1 className="font-editorial text-4xl text-[#242420] sm:text-5xl">{item.title}</h1>
      <p className="mt-3 text-base text-[#696960]">{item.summary}</p>
      <div className="mt-8 border-t border-[#E2DED5] pt-8">
        <ArticleBody html={html} />
      </div>
    </div>
  );
}
