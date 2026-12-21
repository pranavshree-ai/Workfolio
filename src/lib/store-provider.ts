import {
  getContentStoreMode,
  supabaseRest,
  uploadToSupabaseStorage,
} from "./supabase-admin";
import {
  getStoredGlossary,
  getStoredLearningPaths,
  getStoredResources,
  logAuditEvent,
  saveStoredGlossary,
  saveStoredLearningPaths,
  saveStoredResources,
} from "./studio-store";
import type { LearningPath } from "@/data/learning-paths";
import type { GlossaryEntry } from "@/data/glossary";
import type { CuratedResource } from "@/data/resources";

/**
 * Dual-provider storage facade:
 * - CONTENT_STORE=local (default for local development): local Markdown/JSON store
 * - CONTENT_STORE=supabase (required on Vercel production): PostgreSQL + Storage
 *
 * Fails loudly if CONTENT_STORE=supabase and credentials are missing.
 */
export async function loadLearningPaths(): Promise<LearningPath[]> {
  if (getContentStoreMode() === "supabase") {
    return supabaseRest<LearningPath[]>(
      "learning_paths?select=slug,title,subtitle,difficulty,estimatedHours:estimated_hours,accentHex:accent_hex,prerequisites,objectives,chapters,exercises,externalRef:external_ref"
    );
  }
  return getStoredLearningPaths();
}

export async function persistLearningPaths(paths: LearningPath[], actor: string): Promise<LearningPath[]> {
  if (getContentStoreMode() === "supabase") {
    const payload = paths.map((p) => ({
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
      updated_at: new Date().toISOString(),
    }));
    await supabaseRest("learning_paths?on_conflict=slug", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify(payload),
    });
    await recordAudit(actor, "update_learning_paths", `${paths.length} paths`);
    return paths;
  }
  const saved = saveStoredLearningPaths(paths);
  logAuditEvent({ actor, action: "update_learning_paths", target: `${saved.length} paths` });
  return saved;
}

export async function loadGlossary(): Promise<GlossaryEntry[]> {
  if (getContentStoreMode() === "supabase") {
    return supabaseRest<GlossaryEntry[]>(
      "glossary_entries?select=slug,term,category,definition,formula,relatedHref:related_href&order=term.asc"
    );
  }
  return getStoredGlossary();
}

export async function persistGlossary(entries: GlossaryEntry[], actor: string, target: string): Promise<GlossaryEntry[]> {
  if (getContentStoreMode() === "supabase") {
    const payload = entries.map((e) => ({
      slug: e.slug,
      term: e.term,
      category: e.category,
      definition: e.definition,
      formula: e.formula ?? null,
      related_href: e.relatedHref ?? null,
      updated_at: new Date().toISOString(),
    }));
    await supabaseRest("glossary_entries?on_conflict=slug", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify(payload),
    });
    await recordAudit(actor, "upsert_glossary", target);
    return entries;
  }
  const saved = saveStoredGlossary(entries);
  logAuditEvent({ actor, action: "upsert_glossary", target });
  return saved;
}

export async function loadResources(): Promise<CuratedResource[]> {
  if (getContentStoreMode() === "supabase") {
    return supabaseRest<CuratedResource[]>(
      "curated_resources?select=id,title,provider,url,description,resourceType:resource_type,difficulty,cost,topic,lastVerified:last_verified&order=last_verified.desc"
    );
  }
  return getStoredResources();
}

export async function persistResources(items: CuratedResource[], actor: string, target: string): Promise<CuratedResource[]> {
  if (getContentStoreMode() === "supabase") {
    const payload = items.map((r) => ({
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
      updated_at: new Date().toISOString(),
    }));
    await supabaseRest("curated_resources?on_conflict=id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify(payload),
    });
    await recordAudit(actor, "upsert_resource", target);
    return items;
  }
  const saved = saveStoredResources(items);
  logAuditEvent({ actor, action: "upsert_resource", target });
  return saved;
}

export async function recordAudit(actor: string, action: string, target: string): Promise<void> {
  if (getContentStoreMode() === "supabase") {
    await supabaseRest("audit_logs", {
      method: "POST",
      body: JSON.stringify({ actor, action, target }),
    });
    return;
  }
  logAuditEvent({ actor, action, target });
}

export { uploadToSupabaseStorage, getContentStoreMode };
