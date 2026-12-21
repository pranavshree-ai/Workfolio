import fs from "node:fs";
import path from "node:path";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { MediaUploader } from "@/components/MediaUploader";

function listFiles(dirName: string): string[] {
  const full = path.join(process.cwd(), "public", dirName);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).map((f) => `/${dirName}/${f}`);
}

export default async function AdminMediaPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const images = listFiles("images");
  const papers = listFiles("papers");
  const uploads = listFiles("uploads");

  return (
    <div className="editorial-sheet rounded-3xl p-6 sm:p-10 space-y-8">
      <div>
        <h1 className="font-editorial text-4xl text-[#242420]">Media &amp; PDFs</h1>
        <p className="mt-2 text-sm text-[#696960]">
          Upload cover assets or downloadable working paper PDFs (validated MIME types, max 10 MB).
        </p>
      </div>

      <MediaUploader />

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-editorial text-2xl text-[#242420]">Research PDFs</h2>
          <ul className="mt-3 space-y-2 text-xs font-mono text-[#696960]">
            {papers.map((p) => (
              <li key={p} className="rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-2">
                <a href={p} className="hover:text-[#9B482C]">{p}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-editorial text-2xl text-[#242420]">Images &amp; Uploads</h2>
          <ul className="mt-3 space-y-2 text-xs font-mono text-[#696960]">
            {[...uploads, ...images].map((img) => (
              <li key={img} className="rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-2">
                <a href={img} className="hover:text-[#9B482C]">{img}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
