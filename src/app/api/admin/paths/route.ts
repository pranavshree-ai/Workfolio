import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import {
  getStoredLearningPaths,
  logAuditEvent,
  saveStoredLearningPaths,
} from "@/lib/studio-store";
import type { LearningPath } from "@/data/learning-paths";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ paths: getStoredLearningPaths() });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as { paths?: LearningPath[] };
  if (!Array.isArray(body.paths)) {
    return NextResponse.json({ error: "Invalid paths payload." }, { status: 400 });
  }
  const saved = saveStoredLearningPaths(body.paths);
  logAuditEvent({ actor: session.email, action: "update_learning_paths", target: `${saved.length} paths` });
  revalidatePath("/");
  revalidatePath("/paths");
  return NextResponse.json({ ok: true, paths: saved });
}
