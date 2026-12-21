import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getContentStoreMode, uploadToSupabaseStorage } from "@/lib/store-provider";
import { slugify } from "@/lib/utils";

const ALLOWED_TYPES: Record<string, { ext: string; dir: string }> = {
  "image/png": { ext: "png", dir: "uploads" },
  "image/jpeg": { ext: "jpg", dir: "uploads" },
  "image/webp": { ext: "webp", dir: "uploads" },
  "application/pdf": { ext: "pdf", dir: "papers" },
};

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }

  const rule = ALLOWED_TYPES[file.type];
  if (!rule) {
    return NextResponse.json(
      { error: "Only PNG, JPEG, WebP, and PDF uploads are permitted." },
      { status: 400 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File exceeds 10 MB limit." }, { status: 400 });
  }

  const baseName = slugify(file.name.replace(/\.[^.]+$/, "")) || "upload";
  const fileName = `${baseName}-${Date.now().toString(36)}.${rule.ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (getContentStoreMode() === "supabase") {
    try {
      const uploaded = await uploadToSupabaseStorage({
        objectPath: `${rule.dir}/${fileName}`,
        contentType: file.type,
        data: buffer,
      });
      return NextResponse.json({
        ok: true,
        provider: "supabase",
        url: uploaded.publicUrl,
        path: uploaded.path,
        size: file.size,
        type: file.type,
      });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Supabase upload failed." },
        { status: 500 }
      );
    }
  }

  const outDir = path.join(process.cwd(), "public", rule.dir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, fileName), buffer);

  return NextResponse.json({
    ok: true,
    provider: "local",
    url: `/${rule.dir}/${fileName}`,
    size: file.size,
    type: file.type,
  });
}
