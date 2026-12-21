import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { getContentById, saveContentFile } from "@/lib/content";
import { getRevisions, logAuditEvent } from "@/lib/studio-store";
import { contentHref } from "@/lib/utils";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const existing = getContentById(id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { revisionId } = (await request.json()) as { revisionId?: string };
  const rev = getRevisions(existing.id).find((r) => r.revisionId === revisionId);
  if (!rev) return NextResponse.json({ error: "Revision not found" }, { status: 404 });

  const saved = saveContentFile({
    frontmatter: {
      ...existing,
      title: rev.title,
      summary: rev.summary,
      status: rev.status === "published" ? "published" : "draft",
      updated: new Date().toISOString().slice(0, 10),
    },
    content: rev.content,
    previousFilePath: existing.filePath,
  });

  logAuditEvent({ actor: session.email, action: "restore_revision", target: `${existing.id}:${revisionId}` });
  revalidatePath("/");
  revalidatePath(contentHref(saved.type, saved.slug));
  return NextResponse.json({ ok: true, item: saved });
}
