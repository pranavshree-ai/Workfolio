"use client";

import { useRouter } from "next/navigation";

export function AdminLogoutButton() {
  const router = useRouter();
  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-3 py-1.5 text-xs font-medium text-[#242420] hover:border-[#9B482C]"
    >
      Sign out
    </button>
  );
}
