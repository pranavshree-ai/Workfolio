/**
 * Idempotent local-to-Supabase full studio importer.
 * Imports: publications (43+ Markdown files), learning_paths, glossary_entries, curated_resources.
 *
 * Usage (dry-run by default without env vars):
 *   node scripts/import-to-supabase.mjs
 *
 * Live upsert:
 *   NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/import-to-supabase.mjs
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const contentRoot = path.join(process.cwd(), "content");
const dirs = ["articles", "research", "notes", "experiments", "case-studies"];

const publications = [];
for (const dir of dirs) {
  const full = path.join(contentRoot, dir);
  if (!fs.existsSync(full)) continue;
  for (const file of fs.readdirSync(full)) {
    if (!/\.(md|mdx)$/i.test(file)) continue;
    const raw = fs.readFileSync(path.join(full, file), "utf8");
    const { data, content } = matter(raw);
    publications.push({
      slug: data.slug || file.replace(/\.(md|mdx)$/i, ""),
      type: data.type || dir.replace(/s$/, ""),
      status: data.status || "draft",
      title: data.title || file,
      summary: data.summary || "",
      body_mdx: content.trim(),
      category: data.category || "Software Engineering",
      category_slug: data.categorySlug || "software-engineering",
      tags: Array.isArray(data.tags) ? data.tags : [],
      published_at: data.date ? new Date(data.date).toISOString() : null,
    });
  }
}

const readJson = (name) => {
  const p = path.join(contentRoot, "data", name);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : [];
};

const paths = readJson("learning-paths.json");
const glossary = readJson("glossary.json");
const resources = readJson("resources.json");

console.log(
  `Dry-run inventory: ${publications.length} publications (${publications.filter((p) => p.status === "published").length} published, ${publications.filter((p) => p.status !== "published").length} drafts), ${paths.length} learning paths, ${glossary.length} glossary terms, ${resources.length} resources.`
);

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.log("DRY RUN: Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to run live upsert.");
  process.exit(0);
}

async function upsert(table, conflict, rows) {
  if (rows.length === 0) return;
  const res = await fetch(`${supabaseUrl}/rest/v1/${table}?on_conflict=${conflict}`, {
    method: "POST",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates",
    },
    body: JSON.stringify(rows),
  });
  if (!res.ok) throw new Error(`${table} failed: ${res.status} ${await res.text()}`);
  console.log(`Upserted ${rows.length} rows into ${table}.`);
}

await upsert("publications", "type,slug", publications);
await upsert(
  "learning_paths",
  "slug",
  paths.map((p) => ({
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle,
    difficulty: p.difficulty,
    estimated_hours: p.estimatedHours,
    accent_hex: p.accentHex,
    prerequisites: p.prerequisites,
    objectives: p.objectives,
    chapters: p.chapters,
    exercises: p.exercises,
    external_ref: p.externalRef,
  }))
);
await upsert(
  "glossary_entries",
  "slug",
  glossary.map((g) => ({
    slug: g.slug,
    term: g.term,
    category: g.category,
    definition: g.definition,
    formula: g.formula || null,
    related_href: g.relatedHref || null,
  }))
);
await upsert(
  "curated_resources",
  "id",
  resources.map((r) => ({
    id: r.id,
    title: r.title,
    provider: r.provider,
    url: r.url,
    description: r.description,
    resource_type: r.resourceType,
    difficulty: r.difficulty,
    cost: r.cost,
    topic: r.topic,
    last_verified: r.lastVerified,
  }))
);
console.log("Full idempotent Supabase import completed.");
