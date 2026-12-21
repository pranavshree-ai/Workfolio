import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { KNOWLEDGE_CATEGORIES } from "./site";
import { contentHref, slugify } from "./utils";
import type {
  CollectionDef,
  ContentFrontmatter,
  ContentItem,
  ContentStatus,
  ContentType,
  SearchDocument,
} from "./types";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const REDIRECTS_FILE = path.join(CONTENT_ROOT, "redirects.json");

const TYPE_DIRS: Record<ContentType, string> = {
  article: "articles",
  research: "research",
  note: "notes",
  experiment: "experiments",
  "case-study": "case-studies",
};

export const COLLECTIONS: CollectionDef[] = [
  {
    slug: "production-rag-systems",
    title: "Production RAG Systems",
    description:
      "End-to-end architecture, chunking, hybrid retrieval, Marathi/English indexing, and hallucination guardrails from real builds.",
    accentColor: "#F4DD86",
  },
  {
    slug: "llmops-and-evaluation",
    title: "LLMOps & Evaluation",
    description:
      "Dual-judge scoring, structured outputs, drift monitoring, latency budgets, and reproducible ML pipelines.",
    accentColor: "#C8DFEE",
  },
  {
    slug: "ai-coding-workflows",
    title: "AI Coding Workflows",
    description:
      "Execution-first engineering rules, adaptive modes, and practical tools for shipping faster without sacrificing rigor.",
    accentColor: "#CDE5D5",
  },
  {
    slug: "building-practical-ai",
    title: "Building Practical AI",
    description:
      "Product engineering notes, CPU-only constraints, sandboxing, and honest trade-offs when shipping AI software.",
    accentColor: "#F2C9AA",
  },
];

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function readContentFile(filePath: string, fallbackType: ContentType): ContentItem | null {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const fm = data as Partial<ContentFrontmatter>;
    const fileSlug = path.basename(filePath).replace(/\.(mdx|md)$/i, "");
    const rt = readingTime(content);
    const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

    const category = fm.category || "Software Engineering";
    const categorySlug = fm.categorySlug || slugify(category);
    const status: ContentStatus = fm.status === "draft" ? "draft" : "published";

    return {
      id: fm.id || `${fallbackType}-${fileSlug}`,
      title: fm.title || fileSlug,
      subtitle: fm.subtitle,
      slug: fm.slug || fileSlug,
      type: (fm.type as ContentType) || fallbackType,
      status,
      featured: Boolean(fm.featured),
      date: fm.date || "2026-12-01",
      updated: fm.updated || fm.date || "2026-12-01",
      category,
      categorySlug,
      tags: Array.isArray(fm.tags) ? fm.tags.map(String) : [],
      collection: fm.collection,
      summary: fm.summary || "",
      directAnswer: fm.directAnswer,
      keyTakeaways: Array.isArray(fm.keyTakeaways) ? fm.keyTakeaways : [],
      coverImage: fm.coverImage,
      coverAlt: fm.coverAlt,
      noteColor: fm.noteColor,
      noteMaturity: fm.noteMaturity,
      aiDisclosure: fm.aiDisclosure,
      references: Array.isArray(fm.references) ? fm.references : [],
      faqs: Array.isArray(fm.faqs) ? fm.faqs : [],
      research: fm.research,
      canonicalUrl: fm.canonicalUrl,
      seoTitle: fm.seoTitle,
      seoDescription: fm.seoDescription,
      content,
      readingTime: rt.text,
      readingMinutes: Math.max(1, Math.round(rt.minutes)),
      wordCount,
      filePath,
    };
  } catch {
    return null;
  }
}

export function getAllContent(options?: {
  includeDrafts?: boolean;
  type?: ContentType;
}): ContentItem[] {
  const includeDrafts = options?.includeDrafts ?? false;
  const typesToScan: ContentType[] = options?.type
    ? [options.type]
    : ["article", "research", "note", "experiment", "case-study"];

  const items: ContentItem[] = [];

  for (const type of typesToScan) {
    const dir = path.join(CONTENT_ROOT, TYPE_DIRS[type]);
    if (!fs.existsSync(dir)) continue;

    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      if (!/\.(md|mdx)$/i.test(entry.name)) continue;
      const item = readContentFile(path.join(dir, entry.name), type);
      if (!item) continue;
      if (!includeDrafts && item.status !== "published") continue;
      items.push(item);
    }
  }

  return items.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getContentBySlug(
  type: ContentType,
  slug: string,
  includeDrafts = false
): ContentItem | null {
  const all = getAllContent({ type, includeDrafts });
  return all.find((item) => item.slug === slug) ?? null;
}

export function getContentById(id: string): ContentItem | null {
  const all = getAllContent({ includeDrafts: true });
  return all.find((item) => item.id === id) ?? null;
}

export function getFeaturedContent(): ContentItem | null {
  const published = getAllContent({ includeDrafts: false });
  return (
    published.find((item) => item.featured && item.type !== "note") ||
    published.find((item) => item.type === "article") ||
    published[0] ||
    null
  );
}

export function getRelatedContent(item: ContentItem, limit = 3): ContentItem[] {
  const pool = getAllContent({ includeDrafts: false }).filter(
    (other) => other.id !== item.id
  );
  const tagSet = new Set(item.tags.map((t) => t.toLowerCase()));

  const scored = pool.map((candidate) => {
    let score = 0;
    if (candidate.categorySlug === item.categorySlug) score += 3;
    if (candidate.type === item.type) score += 1;
    if (candidate.collection && candidate.collection === item.collection) score += 2;
    for (const tag of candidate.tags) {
      if (tagSet.has(tag.toLowerCase())) score += 2;
    }
    return { candidate, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.candidate);
}

export function getAdjacentContent(item: ContentItem): {
  previous: ContentItem | null;
  next: ContentItem | null;
} {
  const list = getAllContent({ type: item.type, includeDrafts: false });
  const idx = list.findIndex((x) => x.id === item.id);
  if (idx === -1) return { previous: null, next: null };
  return {
    previous: idx < list.length - 1 ? list[idx + 1] ?? null : null,
    next: idx > 0 ? list[idx - 1] ?? null : null,
  };
}

export function getCategoryCounts(): Array<{
  slug: string;
  name: string;
  description: string;
  bgHex: string;
  rotation: string;
  count: number;
}> {
  const published = getAllContent({ includeDrafts: false });
  return KNOWLEDGE_CATEGORIES.map((cat) => {
    const count = published.filter(
      (item) =>
        item.categorySlug === cat.slug ||
        (cat.slug === "research" && item.type === "research") ||
        (cat.slug === "personal-notes" && item.type === "note")
    ).length;
    return {
      slug: cat.slug,
      name: cat.name,
      description: cat.description,
      bgHex: cat.bgHex,
      rotation: cat.rotation,
      count,
    };
  });
}

export function getAllTopics(): Array<{ slug: string; name: string; count: number }> {
  const map = new Map<string, { name: string; count: number }>();
  const published = getAllContent({ includeDrafts: false });

  for (const item of published) {
    const catSlug = item.categorySlug;
    const existingCat = map.get(catSlug);
    if (existingCat) existingCat.count++;
    else map.set(catSlug, { name: item.category, count: 1 });

    for (const tag of item.tags) {
      const s = slugify(tag);
      const ex = map.get(s);
      if (ex) ex.count++;
      else map.set(s, { name: tag, count: 1 });
    }
  }

  return Array.from(map.entries())
    .map(([slug, val]) => ({ slug, ...val }))
    .sort((a, b) => b.count - a.count);
}

export function getContentByTopic(topicSlug: string): ContentItem[] {
  const published = getAllContent({ includeDrafts: false });
  return published.filter(
    (item) =>
      item.categorySlug === topicSlug ||
      (topicSlug === "research" && item.type === "research") ||
      (topicSlug === "personal-notes" && item.type === "note") ||
      item.tags.some((t) => slugify(t) === topicSlug)
  );
}

export function getSearchIndex(): SearchDocument[] {
  return getAllContent({ includeDrafts: false }).map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    type: item.type,
    href: contentHref(item.type, item.slug),
    summary: item.summary,
    category: item.category,
    categorySlug: item.categorySlug,
    tags: item.tags,
    date: item.date,
    readingTime: item.readingTime,
    excerpt: `${item.summary} ${item.content.replace(/[#>*`_\[\]]/g, " ").slice(0, 600)}`,
  }));
}

export function saveContentFile(input: {
  frontmatter: ContentFrontmatter;
  content: string;
  previousFilePath?: string;
}): ContentItem {
  const dir = path.join(CONTENT_ROOT, TYPE_DIRS[input.frontmatter.type]);
  ensureDir(dir);

  const safeSlug = slugify(input.frontmatter.slug || input.frontmatter.title);
  if (!safeSlug) {
    throw new Error("A valid slug or title is required.");
  }

  const targetPath = path.join(dir, `${safeSlug}.md`);
  const serialized = matter.stringify(input.content.trim() + "\n", {
    ...input.frontmatter,
    slug: safeSlug,
  });

  if (input.previousFilePath && input.previousFilePath !== targetPath && fs.existsSync(input.previousFilePath)) {
    fs.unlinkSync(input.previousFilePath);
  }

  fs.writeFileSync(targetPath, serialized, "utf8");
  const saved = readContentFile(targetPath, input.frontmatter.type);
  if (!saved) {
    throw new Error("Failed to read back saved content.");
  }
  return saved;
}

export function deleteContentById(id: string): boolean {
  const item = getContentById(id);
  if (!item || !item.filePath || !fs.existsSync(item.filePath)) {
    return false;
  }
  fs.unlinkSync(item.filePath);
  return true;
}

export interface RedirectRule {
  from: string;
  to: string;
  permanent: boolean;
}

export function getRedirects(): RedirectRule[] {
  try {
    if (!fs.existsSync(REDIRECTS_FILE)) return [];
    const raw = fs.readFileSync(REDIRECTS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRedirect(rule: RedirectRule): RedirectRule[] {
  ensureDir(CONTENT_ROOT);
  const current = getRedirects().filter((r) => r.from !== rule.from);
  const next = [...current, rule];
  fs.writeFileSync(REDIRECTS_FILE, JSON.stringify(next, null, 2), "utf8");
  return next;
}
