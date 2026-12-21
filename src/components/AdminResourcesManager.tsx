"use client";

import { useState } from "react";
import type { CuratedResource } from "@/data/resources";

export function AdminResourcesManager({ initial }: { initial: CuratedResource[] }) {
  const [items, setItems] = useState(initial);
  const [title, setTitle] = useState("");
  const [provider, setProvider] = useState("");
  const [url, setUrl] = useState("");
  const [topic, setTopic] = useState("LLM Engineering");
  const [description, setDescription] = useState("");
  const [resourceType, setResourceType] = useState<CuratedResource["resourceType"]>("Documentation");
  const [difficulty, setDifficulty] = useState<CuratedResource["difficulty"]>("Intermediate");
  const [cost, setCost] = useState<CuratedResource["cost"]>("Free");
  const [message, setMessage] = useState("");

  const addResource = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    const res = await fetch("/api/admin/resources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, provider, url, topic, description, resourceType, difficulty, cost }),
    });
    const data = (await res.json()) as { resources?: CuratedResource[]; error?: string };
    if (!res.ok) {
      setMessage(data.error || "Failed to save resource.");
      return;
    }
    setItems(data.resources || items);
    setTitle(""); setProvider(""); setUrl(""); setDescription("");
    setMessage("Saved resource and revalidated /library.");
  };

  const deleteResource = async (id: string) => {
    const res = await fetch("/api/admin/resources", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = (await res.json()) as { resources?: CuratedResource[] };
    if (res.ok && data.resources) setItems(data.resources);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={addResource} className="grid gap-3 rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5 sm:grid-cols-3">
        <input required placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-2 text-xs" />
        <input required placeholder="Provider" value={provider} onChange={(e) => setProvider(e.target.value)} className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-2 text-xs" />
        <input required type="url" placeholder="https://..." value={url} onChange={(e) => setUrl(e.target.value)} className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-2 text-xs" />
        <input required placeholder="Topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-2 text-xs" />
        <select value={resourceType} onChange={(e) => setResourceType(e.target.value as CuratedResource["resourceType"])} className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-2 text-xs">
          {["Course", "Documentation", "Book", "Paper", "Roadmap", "Journal"].map((t) => <option key={t}>{t}</option>)}
        </select>
        <div className="flex gap-2">
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as CuratedResource["difficulty"])} className="flex-1 rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-2 py-2 text-xs">
            <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
          </select>
          <select value={cost} onChange={(e) => setCost(e.target.value as CuratedResource["cost"])} className="rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-2 py-2 text-xs">
            <option>Free</option><option>Paid</option>
          </select>
        </div>
        <textarea required placeholder="Short description" value={description} onChange={(e) => setDescription(e.target.value)} className="sm:col-span-2 rounded-lg border border-[#E2DED5] bg-[#FDFCF9] px-3 py-2 text-xs" rows={2} />
        <button type="submit" className="rounded-lg bg-[#242420] px-4 py-2 text-xs font-medium text-[#FDFCF9] hover:bg-[#9B482C]">Add / Update Resource</button>
        {message && <p className="sm:col-span-3 text-xs font-medium text-[#166534]">{message}</p>}
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E2DED5] font-mono text-[10px] uppercase text-[#696960]">
              <th className="py-2 pr-4">Title</th><th className="py-2 pr-4">Provider</th><th className="py-2 pr-4">Topic</th><th className="py-2 pr-4">Verified</th><th className="py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2DED5]">
            {items.map((r) => (
              <tr key={r.id}>
                <td className="py-3 pr-4 font-medium text-[#242420]">{r.title}</td>
                <td className="py-3 pr-4 text-[#696960]">{r.provider}</td>
                <td className="py-3 pr-4 text-[#696960]">{r.topic}</td>
                <td className="py-3 pr-4 font-mono text-[#696960]">{r.lastVerified}</td>
                <td className="py-3 text-right"><button type="button" onClick={() => deleteResource(r.id)} className="text-[#9B2C2C] hover:underline">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
