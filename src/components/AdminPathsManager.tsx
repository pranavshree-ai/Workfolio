"use client";

import { useState } from "react";
import type { LearningPath } from "@/data/learning-paths";

export function AdminPathsManager({ initial }: { initial: LearningPath[] }) {
  const [paths, setPaths] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const moveLesson = (pathIdx: number, chapIdx: number, lessonIdx: number, dir: -1 | 1) => {
    const copy = structuredClone(paths);
    const lessons = copy[pathIdx]?.chapters[chapIdx]?.lessons;
    if (!lessons) return;
    const target = lessonIdx + dir;
    if (target < 0 || target >= lessons.length) return;
    const [moved] = lessons.splice(lessonIdx, 1);
    if (moved) lessons.splice(target, 0, moved);
    setPaths(copy);
  };

  const saveAll = async () => {
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/admin/paths", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paths }),
    });
    setSaving(false);
    setMessage(res.ok ? "Saved learning path ordering and revalidated /paths." : "Failed to save learning paths.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#696960]">Reorder lessons inside any chapter and save persistently to <code>content/data/learning-paths.json</code>.</p>
        <button type="button" onClick={saveAll} disabled={saving} className="rounded-xl bg-[#242420] px-4 py-2 text-xs font-medium text-[#FDFCF9] hover:bg-[#9B482C] disabled:opacity-60">
          {saving ? "Saving..." : "Save path changes"}
        </button>
      </div>
      {message && <p className="text-xs font-medium text-[#166534]">{message}</p>}

      <div className="space-y-4">
        {paths.map((p, pIdx) => (
          <div key={p.slug} className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5">
            <p className="font-mono text-[10px] uppercase text-[#9B482C]">{p.difficulty} · {p.estimatedHours}</p>
            <h2 className="mt-1 font-editorial text-2xl text-[#242420]">{p.title}</h2>
            <div className="mt-4 space-y-3">
              {p.chapters.map((ch, cIdx) => (
                <div key={ch.title} className="rounded-xl border border-[#E2DED5] bg-[#FDFCF9] p-4">
                  <p className="text-xs font-semibold text-[#242420]">{ch.title}</p>
                  <ul className="mt-2 space-y-1.5 text-xs">
                    {ch.lessons.map((l, lIdx) => (
                      <li key={l.id} className="flex items-center justify-between gap-2 rounded bg-[#F7F5EF] px-3 py-1.5">
                        <span>{l.title} <span className="font-mono text-[10px] text-[#696960]">({l.kind})</span></span>
                        <div className="flex gap-1">
                          <button type="button" onClick={() => moveLesson(pIdx, cIdx, lIdx, -1)} className="rounded border border-[#E2DED5] bg-[#FDFCF9] px-2 py-0.5 text-[10px]">↑</button>
                          <button type="button" onClick={() => moveLesson(pIdx, cIdx, lIdx, 1)} className="rounded border border-[#E2DED5] bg-[#FDFCF9] px-2 py-0.5 text-[10px]">↓</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
