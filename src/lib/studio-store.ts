import fs from "node:fs";
import path from "node:path";
import { LEARNING_PATHS, type LearningPath } from "@/data/learning-paths";
import { GLOSSARY_ENTRIES, type GlossaryEntry } from "@/data/glossary";
import { CURATED_RESOURCES, type CuratedResource } from "@/data/resources";

const DATA_DIR = path.join(process.cwd(), "content", "data");
const REVISIONS_DIR = path.join(process.cwd(), "content", ".revisions");

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readJsonOrSeed<T>(fileName: string, seed: T): T {
  const filePath = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(filePath)) {
    ensureDir(DATA_DIR);
    fs.writeFileSync(filePath, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  } catch {
    return seed;
  }
}

function writeJson<T>(fileName: string, data: T): T {
  ensureDir(DATA_DIR);
  const filePath = path.join(DATA_DIR, fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
  return data;
}

// Persistent Learning Paths
export function getStoredLearningPaths(): LearningPath[] {
  return readJsonOrSeed("learning-paths.json", LEARNING_PATHS);
}

export function saveStoredLearningPaths(paths: LearningPath[]): LearningPath[] {
  return writeJson("learning-paths.json", paths);
}

// Persistent Glossary
export function getStoredGlossary(): GlossaryEntry[] {
  return readJsonOrSeed("glossary.json", GLOSSARY_ENTRIES);
}

export function saveStoredGlossary(entries: GlossaryEntry[]): GlossaryEntry[] {
  return writeJson("glossary.json", entries);
}

// Persistent Curated Resources
export function getStoredResources(): CuratedResource[] {
  return readJsonOrSeed("resources.json", CURATED_RESOURCES);
}

export function saveStoredResources(items: CuratedResource[]): CuratedResource[] {
  return writeJson("resources.json", items);
}

// Revision history for Markdown publications
export interface RevisionSnapshot {
  revisionId: string;
  contentId: string;
  title: string;
  status: string;
  summary: string;
  content: string;
  savedAt: string;
}

export function recordRevision(snap: Omit<RevisionSnapshot, "revisionId" | "savedAt">): RevisionSnapshot {
  ensureDir(REVISIONS_DIR);
  const safeId = snap.contentId.replace(/[^a-zA-Z0-9_-]/g, "_");
  const filePath = path.join(REVISIONS_DIR, `${safeId}.json`);
  const existing = getRevisions(snap.contentId);
  const entry: RevisionSnapshot = {
    ...snap,
    revisionId: `rev_${Date.now().toString(36)}`,
    savedAt: new Date().toISOString(),
  };
  const next = [entry, ...existing].slice(0, 20);
  fs.writeFileSync(filePath, JSON.stringify(next, null, 2), "utf8");
  return entry;
}

export function getRevisions(contentId: string): RevisionSnapshot[] {
  const safeId = contentId.replace(/[^a-zA-Z0-9_-]/g, "_");
  const filePath = path.join(REVISIONS_DIR, `${safeId}.json`);
  if (!fs.existsSync(filePath)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Audit log (persistent local JSON)
export interface AuditEvent {
  at: string;
  actor: string;
  action: string;
  target: string;
}

export function logAuditEvent(event: Omit<AuditEvent, "at">) {
  const current = readJsonOrSeed<AuditEvent[]>("audit-log.json", []);
  const next: AuditEvent[] = [{ ...event, at: new Date().toISOString() }, ...current].slice(0, 200);
  writeJson("audit-log.json", next);
}

export function getAuditLogs(): AuditEvent[] {
  return readJsonOrSeed<AuditEvent[]>("audit-log.json", []);
}
