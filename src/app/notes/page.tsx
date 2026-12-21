import Link from "next/link";
import { getAllContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { formatDate, noteColorHex } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Notes & Digital Garden",
  description:
    "Short-form learning notes, evergreen concepts, checklists, commands, and work-in-progress observations from Pranav Jadhav's desk.",
  path: "/notes",
});

export default function NotesPage() {
  const notes = getAllContent({ type: "note", includeDrafts: false });

  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1260px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12 lg:px-14">
        <header className="max-w-2xl border-b border-[#E2DED5] pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            Digital Garden · Chronological Wall
          </p>
          <h1 className="mt-2 font-editorial text-5xl leading-[1.06] text-[#242420] sm:text-[56px]">
            Notes from my desk
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#696960]">
            Compact discoveries, checklists, commands, and evolving mental models
            — labeled as seed, budding, or evergreen notes.
          </p>
        </header>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note, idx) => {
            const rotations = ["-1deg", "0.8deg", "-0.5deg", "1deg", "-0.7deg", "0.6deg"];
            return (
              <Link
                key={note.id}
                href={`/notes/${note.slug}`}
                className="flex flex-col justify-between rounded-xl border border-[#242420]/10 p-5 shadow-[0_2px_4px_rgba(36,36,32,0.06),0_12px_20px_-12px_rgba(36,36,32,0.16)] transition-all hover:rotate-0 hover:-translate-y-1"
                style={{
                  backgroundColor: noteColorHex(note.noteColor),
                  transform: `rotate(${rotations[idx % rotations.length]})`,
                }}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#242420]/65">
                    <span>{note.noteMaturity || "note"}</span>
                    <time dateTime={note.date}>{formatDate(note.date)}</time>
                  </div>
                  <h2 className="mt-3 font-editorial text-2xl leading-tight text-[#242420]">
                    {note.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#242420]/80">
                    {note.summary}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {note.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[#242420]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#242420]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
