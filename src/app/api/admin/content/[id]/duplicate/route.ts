import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getContentById, saveContentFile } from "@/lib/content";
import { logAuditEvent } from "@/lib/studio-store";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const existing = getContentById(id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const copySlug = `${existing.slug}-copy-${Date.now().toString(36).slice(-4)}`;
  const copyId = `${existing.type}-${copySlug}`;

  const saved = saveContentFile({
    frontmatter: {
      ...existing,
      id: copyId,
      slug: copySlug,
      title: `${existing.title} (Copy)`,
      status: "draft",
      featured: false,
      date: new Date().toISOString().slice(0, 10),
      updated: new Date().toISOString().slice(0, 10),
    },
    content: existing.content,
  });

  logAuditEvent({ actor: session.email, action: "duplicate_content", target: `${existing.id}->${saved.id}` });
  return NextResponse.json({ ok: true, item: saved }, { status: 201 });
}
