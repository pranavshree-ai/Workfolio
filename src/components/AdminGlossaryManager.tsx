"use client";

import { useState } from "react";
import type { GlossaryEntry } from "@/data/glossary";

export function AdminGlossaryManager({ initial }: { initial: GlossaryEntry[] }) {
  const [entries, setEntries] = useState(initial);
  const [term, setTerm] = useState("");
  const [category, setCategory] = useState("Machine Learning");
  const [definition, setDefinition] = useState("");
  const [formula, setFormula] = useState("");
  const [message, setMessage] = useState("");

  const addEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    const res = await fetch("/api/admin/glossary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        term,
        category,
        definition,
        formula: formula || undefined,
      }),
    });
    const data = (await res.json()) as { entries?: GlossaryEntry[]; error?: string };
    if (!res.ok) {
      setMessage(data.error || "Failed to save entry.");
      return;
    }
    setEntries(data.entries || entries);
    setTerm("");
    setDefinition("");
    setFormula("");
    setMessage("Saved glossary entry and revalidated /glossary.");
  };

  const removeEntry = async (slug: string) => {
    const res = await fetch("/api/admin/glossary", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });
    const data = (await res.json()) as { entries?: GlossaryEntry[] };
    if (res.ok && data.entries) setEntries(data.entries);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={addEntry} className="grid gap-3 rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5 sm:grid-cols-2">
        <input required placeholder="Term" value={term} onChange={(e) => setTerm(e.target.value)} className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-2 text-xs" />
        <input required placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-2 text-xs" />
        <textarea required placeholder="Concise definition" value={definition} onChange={(e) => setDefinition(e.target.value)} className="sm:col-span-2 rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-2 text-xs" rows={2} />
        <input placeholder="Formula (optional)" value={formula} onChange={(e) => setFormula(e.target.value)} className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-2 font-mono text-xs" />
        <button type="submit" className="rounded-lg bg-[#242420] px-4 py-2 text-xs font-medium text-[#FDFCF9] hover:bg-[#9B482C]">Add / Update Term</button>
        {message && <p className="sm:col-span-2 text-xs font-medium text-[#166534]">{message}</p>}
      </form>

      <ul className="divide-y divide-[#E2DED5] rounded-2xl border border-[#E2DED5] bg-[#FDFCF9]">
        {entries.map((entry) => (
          <li key={entry.slug} className="flex items-start justify-between gap-4 px-5 py-3.5 text-sm">
            <div>
              <div className="flex items-center gap-2">
                <strong className="text-[#242420]">{entry.term}</strong>
                <span className="font-mono text-[10px] uppercase text-[#9B482C]">{entry.category}</span>
              </div>
              <p className="mt-1 text-xs text-[#696960]">{entry.definition}</p>
            </div>
            <button type="button" onClick={() => removeEntry(entry.slug)} className="shrink-0 text-xs text-[#9B2C2C] hover:underline">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
