"use client";

import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="px-3 py-10 sm:px-6">
      <div className="editorial-sheet mx-auto max-w-[760px] rounded-3xl px-8 py-14 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
          Unexpected Error
        </p>
        <h1 className="mt-3 font-editorial text-4xl text-[#242420]">
          Something slipped off the desk.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#696960]">
          {error.message || "We encountered an error while rendering this page."}
        </p>
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-[#242420] px-5 py-2.5 text-sm font-medium text-[#FDFCF9] hover:bg-[#9B482C]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-xl border border-[#E2DED5] bg-[#F7F5EF] px-5 py-2.5 text-sm font-medium text-[#242420]"
          >
            Back to Work
          </Link>
        </div>
      </div>
    </div>
  );
}
