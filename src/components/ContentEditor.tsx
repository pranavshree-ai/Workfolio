"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { ContentItem, ContentStatus, ContentType } from "@/lib/types";
import { cn, slugify } from "@/lib/utils";

const AUTOSAVE_KEY = "wpj_editor_autosave";

export function ContentEditor({
  initial,
  mode,
}: {
  initial?: ContentItem;
  mode: "create" | "edit";
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title || "");
  const [subtitle, setSubtitle] = useState(initial?.subtitle || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [type, setType] = useState<ContentType>(initial?.type || "article");
  const [status, setStatus] = useState<ContentStatus>(initial?.status || "draft");
  const [featured, setFeatured] = useState(Boolean(initial?.featured));
  const [category, setCategory] = useState(initial?.category || "LLM Engineering");
  const [tagsText, setTagsText] = useState((initial?.tags || []).join(", "));
  const [summary, setSummary] = useState(initial?.summary || "");
  const [directAnswer, setDirectAnswer] = useState(initial?.directAnswer || "");
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription || "");
  const [content, setContent] = useState(initial?.content || "## Introduction\n\n");
  const [tab, setTab] = useState<"write" | "preview" | "seo">("write");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // LocalStorage autosave
  useEffect(() => {
    const key = `${AUTOSAVE_KEY}:${initial?.id || "new"}`;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          key,
          JSON.stringify({ title, summary, content, savedAt: new Date().toISOString() })
        );
      } catch {
        // ignore storage quota errors
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [initial?.id, title, summary, content]);

  const handleSave = async () => {
    setSaving(true);
    setError("");
    setMessage("");

    const payload = {
      title,
      subtitle: subtitle || undefined,
      slug: slug || slugify(title),
      type,
      status,
      featured,
      category,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      summary,
      directAnswer: directAnswer || undefined,
      seoTitle: seoTitle || undefined,
      seoDescription: seoDescription || undefined,
      content,
    };

    try {
      const endpoint =
        mode === "create"
          ? "/api/admin/content"
          : `/api/admin/content/${encodeURIComponent(initial!.id)}`;
      const res = await fetch(endpoint, {
        method: mode === "create" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; item?: ContentItem };
      if (!res.ok) {
        setError(data.error || "Failed to save entry.");
        return;
      }
      setMessage(
        status === "published" ? "Saved & published." : "Draft saved successfully."
      );
      if (mode === "create" && data.item) {
        router.push(`/admin/content/${encodeURIComponent(data.item.id)}`);
      } else {
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!initial || !confirm(`Delete "${initial.title}"? This cannot be undone.`)) {
      return;
    }
    const res = await fetch(
      `/api/admin/content/${encodeURIComponent(initial.id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      router.push("/admin/content");
      router.refresh();
    } else {
      setError("Failed to delete entry.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DED5] pb-5">
        <div className="flex items-center gap-2">
          {(["write", "preview", "seo"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium capitalize",
                tab === t
                  ? "bg-[#242420] text-[#FDFCF9]"
                  : "bg-[#F7F5EF] text-[#696960] hover:text-[#242420]"
              )}
            >
              {t === "seo" ? "SEO & AEO" : t}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Publication status"
            value={status}
            onChange={(e) => setStatus(e.target.value as ContentStatus)}
            className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-1.5 text-xs font-medium text-[#242420]"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="rounded-lg bg-[#242420] px-4 py-1.5 text-xs font-medium text-[#FDFCF9] hover:bg-[#9B482C] disabled:opacity-60"
          >
            {saving ? "Saving..." : mode === "create" ? "Create" : "Save changes"}
          </button>
          {mode === "edit" && (
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-1.5 text-xs font-medium text-[#9B2C2C] hover:bg-[#FEE2E2]"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {message && <p className="text-xs font-medium text-[#166534]">{message}</p>}
      {error && <p className="text-xs font-medium text-[#9B2C2C]">{error}</p>}

      {/* Metadata fields */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (mode === "create" && !slug) setSlug(slugify(e.target.value));
            }}
            className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2 text-sm text-[#242420]"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
            Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as ContentType)}
            className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2 text-sm text-[#242420]"
          >
            <option value="article">Article</option>
            <option value="research">Research Paper</option>
            <option value="note">Note</option>
            <option value="experiment">Experiment</option>
            <option value="case-study">Case Study</option>
          </select>
        </div>
        <div>
          <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
            Category
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2 text-sm text-[#242420]"
          />
        </div>
      </div>

      {tab === "write" && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
                URL Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2 font-mono text-xs text-[#242420]"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2 text-xs text-[#242420]"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
              Summary / Excerpt
            </label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2 text-sm text-[#242420]"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
              Markdown / MDX Body (autosaved locally)
            </label>
            <textarea
              rows={18}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] p-4 font-mono text-xs leading-relaxed text-[#242420]"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-[#242420]">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            Mark as featured publication
          </label>
        </div>
      )}

      {tab === "preview" && (
        <div className="rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-8">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">
            Live Draft Preview
          </p>
          <h2 className="mt-2 font-editorial text-4xl text-[#242420]">
            {title || "Untitled"}
          </h2>
          {subtitle && <p className="mt-2 text-base text-[#696960]">{subtitle}</p>}
          <p className="mt-4 text-sm italic text-[#696960]">{summary}</p>
          <pre className="mt-6 whitespace-pre-wrap rounded-xl border border-[#E2DED5] bg-[#F7F5EF] p-5 font-sans text-sm leading-relaxed text-[#242420]">
            {content}
          </pre>
        </div>
      )}

      {tab === "seo" && (
        <div className="space-y-4 rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-6">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
              Subtitle
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2 text-sm text-[#242420]"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
              AEO Short Answer (shown near top of article)
            </label>
            <textarea
              rows={3}
              value={directAnswer}
              onChange={(e) => setDirectAnswer(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2 text-sm text-[#242420]"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
              SEO Title Override
            </label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2 text-sm text-[#242420]"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#696960]">
              SEO Meta Description Override
            </label>
            <textarea
              rows={2}
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2 text-sm text-[#242420]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
