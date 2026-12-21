/**
 * Server-only Supabase REST & Storage client.
 * NEVER import this module into a Client Component.
 */

export function getContentStoreMode(): "local" | "supabase" {
  const raw = (process.env.CONTENT_STORE || "").trim().toLowerCase();
  if (raw === "supabase") return "supabase";
  if (raw === "local") return "local";
  // On Vercel production, never silently assume writable local filesystem
  if (process.env.VERCEL === "1" && process.env.VERCEL_ENV === "production") {
    return "supabase";
  }
  return "local";
}

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const bucket = process.env.SUPABASE_STORAGE_BUCKET?.trim() || "work-studio-media";
  return { url, serviceKey, bucket };
}

export function assertSupabaseConfigured(): {
  url: string;
  serviceKey: string;
  bucket: string;
} {
  const { url, serviceKey, bucket } = getSupabaseConfig();
  if (!url || !serviceKey) {
    throw new Error(
      "CONTENT_STORE=supabase requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. Refusing to fall back to ephemeral filesystem storage."
    );
  }
  return { url: url.replace(/\/+$/, ""), serviceKey, bucket };
}

export async function supabaseRest<T>(
  tablePath: string,
  options: RequestInit = {}
): Promise<T> {
  const { url, serviceKey } = assertSupabaseConfigured();
  const headers = new Headers(options.headers);
  headers.set("apikey", serviceKey);
  headers.set("Authorization", `Bearer ${serviceKey}`);
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${url}/rest/v1/${tablePath}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase REST ${res.status}: ${errText}`);
  }

  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export async function uploadToSupabaseStorage(input: {
  objectPath: string;
  contentType: string;
  data: Buffer;
}): Promise<{ publicUrl: string; path: string }> {
  const { url, serviceKey, bucket } = assertSupabaseConfigured();
  const cleanPath = input.objectPath.replace(/^\/+/, "");
  const res = await fetch(`${url}/storage/v1/object/${bucket}/${cleanPath}`, {
    method: "POST",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": input.contentType,
      "x-upsert": "true",
    },
    body: new Uint8Array(input.data),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase Storage ${res.status}: ${errText}`);
  }

  return {
    path: cleanPath,
    publicUrl: `${url}/storage/v1/object/public/${bucket}/${cleanPath}`,
  };
}
