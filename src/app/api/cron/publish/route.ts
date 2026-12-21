import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getContentStoreMode, supabaseRest } from "@/lib/supabase-admin";

function safeCompare(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

/**
 * Secure scheduled publishing endpoint for Vercel Cron / Schedules.
 * Authenticate with header: Authorization: Bearer <CRON_SECRET>
 */
export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret || secret.length < 16) {
    return NextResponse.json(
      { error: "CRON_SECRET is not configured (minimum 16 characters)." },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token || !safeCompare(token, secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (getContentStoreMode() !== "supabase") {
    return NextResponse.json({
      ok: true,
      mode: "local",
      publishedCount: 0,
      note: "Scheduled publishing requires CONTENT_STORE=supabase with persistent PostgreSQL.",
    });
  }

  const nowIso = new Date().toISOString();
  try {
    const due = await supabaseRest<Array<{ id: string; publication_id: string }>>(
      `scheduled_publications?status=eq.pending&publish_at=lte.${encodeURIComponent(nowIso)}&select=id,publication_id`
    );

    let publishedCount = 0;
    for (const row of due) {
      await supabaseRest(`publications?id=eq.${encodeURIComponent(row.publication_id)}`, {
        method: "PATCH",
        body: JSON.stringify({ status: "published", published_at: nowIso, updated_at: nowIso }),
      });
      await supabaseRest(`scheduled_publications?id=eq.${encodeURIComponent(row.id)}`, {
        method: "PATCH",
        body: JSON.stringify({ status: "published" }),
      });
      await supabaseRest("audit_logs", {
        method: "POST",
        body: JSON.stringify({
          actor: "cron:publish",
          action: "scheduled_publish",
          target: row.publication_id,
        }),
      });
      publishedCount++;
    }

    if (publishedCount > 0) {
      revalidatePath("/");
      revalidatePath("/articles");
      revalidatePath("/research");
      revalidatePath("/notes");
      revalidatePath("/sitemap.xml");
      revalidatePath("/rss.xml");
    }

    return NextResponse.json({ ok: true, mode: "supabase", publishedCount });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Scheduled publish failed." },
      { status: 500 }
    );
  }
}
