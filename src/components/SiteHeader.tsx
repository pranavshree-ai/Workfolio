"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SearchModal } from "./SearchModal";

const NAV_ITEMS = [
  { href: "/", label: "Work" },
  { href: "/articles", label: "Articles" },
  { href: "/research", label: "Research" },
  { href: "/notes", label: "Notes" },
  { href: "/experiments", label: "Experiments" },
  { href: "/library", label: "Library" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 no-print">
        <div className="mx-auto max-w-[1260px]">
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2DED5] bg-[#FDFCF9]/92 px-3.5 py-2.5 shadow-[0_8px_28px_-14px_rgba(36,36,32,0.18)] backdrop-blur-md sm:px-5"
          >
            {/* Brand mark */}
            <Link
              href="/"
              className="flex items-center gap-2.5 text-[#242420] transition-opacity hover:opacity-80"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E2DED5] bg-[#F7F5EF] font-editorial text-base leading-none text-[#9B482C]">
                W
              </span>
              <span className="hidden text-sm font-semibold tracking-tight sm:inline">
                Work by Pranav
              </span>
              <span className="text-sm font-semibold tracking-tight sm:hidden">
                Work
              </span>
            </Link>

            {/* Desktop navigation */}
            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "rounded-lg px-3 py-1.5 text-[13.5px] font-medium transition-colors",
                        isActive
                          ? "bg-[#F0EBE1] text-[#242420]"
                          : "text-[#696960] hover:bg-[#F7F5EF] hover:text-[#242420]"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search publications (Ctrl+K)"
                className="flex items-center gap-2 rounded-lg border border-[#E2DED5] bg-[#F7F5EF] px-2.5 py-1.5 text-[13px] text-[#696960] transition-colors hover:border-[#CCC6B8] hover:text-[#242420]"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden rounded border border-[#E2DED5] bg-[#FDFCF9] px-1.5 py-0.5 font-mono text-[10px] text-[#696960] md:inline">
                  ⌘K
                </kbd>
              </button>

              <a
                href={SITE_CONFIG.parentPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1 rounded-lg border border-[#242420] bg-[#242420] px-3 py-1.5 text-[13px] font-medium text-[#FDFCF9] transition-colors hover:bg-[#9B482C] hover:border-[#9B482C] sm:flex"
              >
                Portfolio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2DED5] bg-[#F7F5EF] text-[#242420] lg:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>

          {/* Mobile navigation drawer */}
          {mobileOpen && (
            <div className="mt-2 rounded-2xl border border-[#E2DED5] bg-[#FDFCF9] p-4 shadow-[0_18px_40px_-18px_rgba(36,36,32,0.2)] lg:hidden">
              <ul className="grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname?.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-sm font-medium",
                          isActive
                            ? "bg-[#F0EBE1] text-[#242420]"
                            : "text-[#696960] hover:bg-[#F7F5EF] hover:text-[#242420]"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-[#E2DED5] pt-3">
                <Link
                  href="/archive"
                  className="text-xs font-medium text-[#696960] hover:text-[#242420]"
                >
                  Archive & Index
                </Link>
                <a
                  href={SITE_CONFIG.parentPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9B482C]"
                >
                  pranavjadhav.in
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
