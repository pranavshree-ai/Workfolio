import type { Metadata } from "next";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth";
import { AdminLogoutButton } from "@/components/AdminLogoutButton";

export const metadata: Metadata = {
  title: "Work Studio — Admin CMS",
  robots: { index: false, follow: false },
};

const SIDEBAR_ITEMS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/content", label: "All content" },
  { href: "/admin/content/new", label: "New entry" },
  { href: "/admin/paths", label: "Learning paths" },
  { href: "/admin/playgrounds", label: "Playgrounds" },
  { href: "/admin/glossary", label: "Glossary" },
  { href: "/admin/resources", label: "Resources" },
  { href: "/admin/media", label: "Media library" },
  { href: "/admin/calendar", label: "Calendar" },
  { href: "/admin/seo", label: "SEO & Audit" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();

  return (
    <div className="min-h-screen bg-[#F0EBE1] px-3 py-5 sm:px-6">
      <div className="mx-auto max-w-[1340px]">
        {session ? (
          <div className="grid gap-5 lg:grid-cols-[230px_minmax(0,1fr)]">
            <aside className="flex flex-col justify-between rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-4 lg:sticky lg:top-5 lg:h-[calc(100vh-2.5rem)]">
              <div>
                <Link href="/admin" className="block px-2 py-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9B482C]">
                    Private CMS
                  </p>
                  <p className="font-editorial text-2xl text-[#242420]">
                    Work Studio
                  </p>
                </Link>
                <nav className="mt-4 space-y-1 text-xs font-medium text-[#696960]">
                  {SIDEBAR_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 transition-colors hover:bg-[#F7F5EF] hover:text-[#242420]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
              <div className="mt-6 space-y-2 border-t border-[#E2DED5] pt-4 text-xs">
                <Link href="/" className="block px-2 text-[#696960] hover:text-[#9B482C]">
                  View public site →
                </Link>
                <AdminLogoutButton />
              </div>
            </aside>
            <div className="min-w-0">{children}</div>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
