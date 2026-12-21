"use client";

import { useState } from "react";

export function MediaUploader() {
  const [status, setStatus] = useState("");
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [uploading, setUploading] = useState(false);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatus("");
    setUploadedUrl("");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/media", { method: "POST", body: form });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok) {
        setStatus(data.error || "Upload failed.");
        return;
      }
      setUploadedUrl(data.url || "");
      setStatus("Uploaded successfully.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-dashed border-[#CCC6B8] bg-[#F7F5EF] p-6">
      <label className="block text-sm font-medium text-[#242420]">
        Upload cover image (PNG, JPEG, WebP) or research PDF (max 10 MB)
      </label>
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp,application/pdf"
        onChange={onFile}
        disabled={uploading}
        className="mt-3 block text-xs text-[#696960]"
      />
      {status && <p className="mt-3 text-xs font-medium text-[#242420]">{status}</p>}
      {uploadedUrl && (
        <p className="mt-1 font-mono text-xs text-[#9B482C]">
          Path: <code>{uploadedUrl}</code>
        </p>
      )}
    </div>
  );
}
