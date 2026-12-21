"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("pranav.shree96@gmail.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {!configured && (
        <div className="rounded-xl border border-[#E2DED5] bg-[#F4DD86]/45 p-3.5 text-xs leading-relaxed text-[#242420]">
          <strong>Setup needed:</strong> Set <code>ADMIN_PASSWORD</code> (8+ chars)
          and <code>ADMIN_SESSION_SECRET</code> (16+ chars) in <code>.env.local</code>{" "}
          to enable sign-in.
        </div>
      )}

      <div>
        <label htmlFor="admin-email" className="block text-xs font-medium text-[#242420]">
          Email
        </label>
        <input
          id="admin-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2.5 text-sm text-[#242420] focus:border-[#9B482C] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="admin-password" className="block text-xs font-medium text-[#242420]">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E2DED5] bg-[#FDFCF9] px-3.5 py-2.5 text-sm text-[#242420] focus:border-[#9B482C] focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-[#9B2C2C]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-[#242420] px-4 py-2.5 text-sm font-medium text-[#FDFCF9] hover:bg-[#9B482C] disabled:opacity-60"
      >
        {loading ? "Signing in..." : "Sign in to Editorial Studio"}
      </button>
    </form>
  );
}
