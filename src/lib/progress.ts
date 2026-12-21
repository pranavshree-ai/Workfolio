"use client";

export interface ProgressEntry {
  href: string;
  title: string;
  kind: string;
  timestamp: number;
}

export interface VisitorProgress {
  recentlyViewed: ProgressEntry[];
  bookmarks: ProgressEntry[];
  completed: string[]; // hrefs
  savedPaths: string[]; // slugs
}

const STORAGE_KEY = "wpj_visitor_progress_v1";

const EMPTY: VisitorProgress = {
  recentlyViewed: [],
  bookmarks: [],
  completed: [],
  savedPaths: [],
};

export function readProgress(): VisitorProgress {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<VisitorProgress>;
    return {
      recentlyViewed: Array.isArray(parsed.recentlyViewed) ? parsed.recentlyViewed : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      savedPaths: Array.isArray(parsed.savedPaths) ? parsed.savedPaths : [],
    };
  } catch {
    return EMPTY;
  }
}

function writeProgress(next: VisitorProgress) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("wpj-progress-updated"));
  } catch {
    // ignore storage errors
  }
}

export function trackView(entry: Omit<ProgressEntry, "timestamp">) {
  const current = readProgress();
  const next: ProgressEntry[] = [
    { ...entry, timestamp: Date.now() },
    ...current.recentlyViewed.filter((i) => i.href !== entry.href),
  ].slice(0, 8);
  writeProgress({ ...current, recentlyViewed: next });
}

export function toggleBookmark(entry: Omit<ProgressEntry, "timestamp">): boolean {
  const current = readProgress();
  const exists = current.bookmarks.some((b) => b.href === entry.href);
  const bookmarks = exists
    ? current.bookmarks.filter((b) => b.href !== entry.href)
    : [{ ...entry, timestamp: Date.now() }, ...current.bookmarks];
  writeProgress({ ...current, bookmarks });
  return !exists;
}

export function toggleCompleted(href: string): boolean {
  const current = readProgress();
  const exists = current.completed.includes(href);
  const completed = exists
    ? current.completed.filter((h) => h !== href)
    : [...current.completed, href];
  writeProgress({ ...current, completed });
  return !exists;
}

export function toggleSavedPath(slug: string): boolean {
  const current = readProgress();
  const exists = current.savedPaths.includes(slug);
  const savedPaths = exists
    ? current.savedPaths.filter((s) => s !== slug)
    : [...current.savedPaths, slug];
  writeProgress({ ...current, savedPaths });
  return !exists;
}
