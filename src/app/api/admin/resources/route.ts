import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import {
  getStoredResources,
  logAuditEvent,
  saveStoredResources,
} from "@/lib/studio-store";
import { slugify } from "@/lib/utils";

const ResourceSchema = z.object({
  title: z.string().trim().min(2).max(200),
  provider: z.string().trim().min(2).max(120),
  url: z.string().trim().url(),
  description: z.string().trim().min(5).max(500),
  resourceType: z.enum(["Course", "Documentation", "Book", "Paper", "Roadmap", "Journal"]),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  cost: z.enum(["Free", "Paid"]),
  topic: z.string().trim().min(2).max(80),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ resources: getStoredResources() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = ResourceSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid resource." }, { status: 400 });
  }

  const id = slugify(parsed.data.title);
  const current = getStoredResources().filter((r) => r.id !== id);
  const next = [
    { ...parsed.data, id, lastVerified: new Date().toISOString().slice(0, 10) },
    ...current,
  ];
  saveStoredResources(next);
  logAuditEvent({ actor: session.email, action: "upsert_resource", target: id });
  revalidatePath("/library");
  revalidatePath("/");
  return NextResponse.json({ ok: true, resources: next }, { status: 201 });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = (await request.json()) as { id?: string };
  if (!id) return NextResponse.json({ error: "ID required." }, { status: 400 });
  const next = getStoredResources().filter((r) => r.id !== id);
  saveStoredResources(next);
  logAuditEvent({ actor: session.email, action: "delete_resource", target: id });
  revalidatePath("/library");
  return NextResponse.json({ ok: true, resources: next });
}
