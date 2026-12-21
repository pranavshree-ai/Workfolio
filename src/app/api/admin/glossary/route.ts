import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import {
  getStoredGlossary,
  logAuditEvent,
  saveStoredGlossary,
} from "@/lib/studio-store";
import { slugify } from "@/lib/utils";

const EntrySchema = z.object({
  term: z.string().trim().min(1).max(120),
  category: z.string().trim().min(1).max(80),
  definition: z.string().trim().min(5).max(800),
  formula: z.string().trim().max(200).optional(),
  relatedHref: z.string().trim().max(200).optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ entries: getStoredGlossary() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = EntrySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid entry." }, { status: 400 });
  }

  const slug = slugify(parsed.data.term);
  const current = getStoredGlossary().filter((e) => e.slug !== slug);
  const next = [{ ...parsed.data, slug }, ...current];
  saveStoredGlossary(next);
  logAuditEvent({ actor: session.email, action: "upsert_glossary", target: slug });
  revalidatePath("/glossary");
  revalidatePath("/");
  return NextResponse.json({ ok: true, entries: next }, { status: 201 });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = (await request.json()) as { slug?: string };
  if (!slug) return NextResponse.json({ error: "Slug required." }, { status: 400 });
  const next = getStoredGlossary().filter((e) => e.slug !== slug);
  saveStoredGlossary(next);
  logAuditEvent({ actor: session.email, action: "delete_glossary", target: slug });
  revalidatePath("/glossary");
  return NextResponse.json({ ok: true, entries: next });
}
