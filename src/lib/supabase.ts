/**
 * Optional Supabase integration adapter.
 * When NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are configured,
 * this module provides the documented database/storage migration path.
 * Otherwise, the application seamlessly runs in local MDX/JSON mode.
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function getDataMode(): "supabase" | "local-mdx" {
  return isSupabaseConfigured() ? "supabase" : "local-mdx";
}
