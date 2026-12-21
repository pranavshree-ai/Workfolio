import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getAllContent, saveContentFile } from "@/lib/content";
import { logAuditEvent, recordRevision } from "@/lib/studio-store";
import { slugify } from "@/lib/utils";
import type { ContentFrontmatter } from "@/lib/types";

const CreateSchema = z.object({
  title: z.string().trim().min(2).max(200),
  subtitle: z.string().trim().max(400).optional(),
  slug: z.string().trim().max(180).optional(),
  type: z.enum(["article", "research", "note", "experiment", "case-study"]),
  status: z.enum(["draft", "published"]).default("draft"),
  featured: z.boolean().optional(),
  category: z.string().trim().min(2).max(80).default("Software Engineering"),
  tags: z.array(z.string()).default([]),
  summary: z.string().trim().max(500).default(""),
  directAnswer: z.string().trim().max(600).optional(),
  seoTitle: z.string().trim().max(120).optional(),
  seoDescription: z.string().trim().max(320).optional(),
  canonicalUrl: z.string().trim().max(300).optional(),
  content: z.string().default(""),
});

function revalidatePublic(slug: string, type: string) {
  revalidatePath("/");
  revalidatePath("/articles");
  revalidatePath("/research");
  revalidatePath("/notes");
  revalidatePath("/experiments");
  revalidatePath("/case-studies");
  revalidatePath("/archive");
  revalidatePath("/sitemap.xml");
  revalidatePath("/rss.xml");
  revalidatePath(`/articles/${slug}`);
  revalidatePath(`/${type === "case-study" ? "case-studies" : type === "research" ? "research" : `${type}s`}/${slug}`);
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const items = getAllContent({ includeDrafts: true });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = CreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed." },
      { status: 400 }
    );
  }

  const now = new Date().toISOString().slice(0, 10);
  const safeSlug = slugify(parsed.data.slug || parsed.data.title);
  const frontmatter: ContentFrontmatter = {
    id: `${parsed.data.type}-${safeSlug}-${Date.now().toString(36)}`,
    title: parsed.data.title,
    subtitle: parsed.data.subtitle || undefined,
    slug: safeSlug,
    type: parsed.data.type,
    status: parsed.data.status,
    featured: parsed.data.featured || false,
    date: now,
    updated: now,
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
    const saved = saveContentFile({ frontmatter, content: parsed.data.content });
    recordRevision({
      contentId: saved.id,
      title: saved.title,
      status: saved.status,
      summary: saved.summary,
      content: saved.content,
    });
    logAuditEvent({ actor: session.email, action: "create_content", target: saved.id });
    revalidatePublic(saved.slug, saved.type);
    return NextResponse.json({ ok: true, item: saved }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save content." },
      { status: 500 }
    );
  }
}
