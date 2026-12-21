import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import {
  deleteContentById,
  getContentById,
  saveContentFile,
  saveRedirect,
} from "@/lib/content";
import { getRevisions, logAuditEvent, recordRevision } from "@/lib/studio-store";
import { contentHref, slugify } from "@/lib/utils";
import type { ContentFrontmatter } from "@/lib/types";

const UpdateSchema = z.object({
  title: z.string().trim().min(2).max(200),
  subtitle: z.string().trim().max(400).optional(),
  slug: z.string().trim().min(2).max(180),
  type: z.enum(["article", "research", "note", "experiment", "case-study"]),
  status: z.enum(["draft", "published"]),
  featured: z.boolean().optional(),
  category: z.string().trim().min(2).max(80),
  tags: z.array(z.string()).default([]),
  summary: z.string().trim().max(500).default(""),
  directAnswer: z.string().trim().max(600).optional(),
  seoTitle: z.string().trim().max(120).optional(),
  seoDescription: z.string().trim().max(320).optional(),
  canonicalUrl: z.string().trim().max(300).optional(),
  content: z.string().default(""),
});

function revalidateAll(oldPath?: string, newPath?: string) {
  revalidatePath("/");
  revalidatePath("/articles");
  revalidatePath("/research");
  revalidatePath("/notes");
  revalidatePath("/experiments");
  revalidatePath("/case-studies");
  revalidatePath("/archive");
  revalidatePath("/sitemap.xml");
  revalidatePath("/rss.xml");
  if (oldPath) revalidatePath(oldPath);
  if (newPath) revalidatePath(newPath);
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const item = getContentById(id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ item, revisions: getRevisions(item.id) });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const existing = getContentById(id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = UpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed." },
      { status: 400 }
    );
  }

  const oldPath = contentHref(existing.type, existing.slug);
  const newSlug = slugify(parsed.data.slug);
  const newPath = contentHref(parsed.data.type, newSlug);
  if (newSlug !== existing.slug || parsed.data.type !== existing.type) {
    saveRedirect({ from: oldPath, to: newPath, permanent: true });
  }

  // Snapshot previous state before overwriting
  recordRevision({
    contentId: existing.id,
    title: existing.title,
    status: existing.status,
    summary: existing.summary,
    content: existing.content,
  });

  const frontmatter: ContentFrontmatter = {
    ...existing,
    title: parsed.data.title,
    subtitle: parsed.data.subtitle || undefined,
    slug: newSlug,
    type: parsed.data.type,
    status: parsed.data.status,
    featured: Boolean(parsed.data.featured),
    updated: new Date().toISOString().slice(0, 10),
    category: parsed.data.category,
    categorySlug: slugify(parsed.data.category),
    tags: parsed.data.tags.map((t) => t.trim()).filter(Boolean),
    summary: parsed.data.summary,
    directAnswer: parsed.data.directAnswer || undefined,
    seoTitle: parsed.data.seoTitle || undefined,
    seoDescription: parsed.data.seoDescription || undefined,
    canonicalUrl: parsed.data.canonicalUrl || undefined,
  };

  try {
    const saved = saveContentFile({
      frontmatter,
      content: parsed.data.content,
      previousFilePath: existing.filePath,
    });
    logAuditEvent({ actor: session.email, action: "update_content", target: saved.id });
    revalidateAll(oldPath, newPath);
    return NextResponse.json({ ok: true, item: saved, revisions: getRevisions(saved.id) });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update content." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const existing = getContentById(id);
  const ok = deleteContentById(id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  logAuditEvent({ actor: session.email, action: "delete_content", target: id });
  revalidateAll(existing ? contentHref(existing.type, existing.slug) : undefined);
  return NextResponse.json({ ok: true });
}
