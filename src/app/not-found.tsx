import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-3 py-12 sm:px-6">
      <div className="editorial-sheet mx-auto max-w-[760px] rounded-3xl px-8 py-16 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-editorial text-5xl text-[#242420]">
          This entry isn&apos;t in the archive yet.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#696960]">
          The page you&apos;re looking for may have moved, been kept as a private
          draft, or never existed. Try searching the library instead.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-[#242420] px-5 py-2.5 text-sm font-medium text-[#FDFCF9] hover:bg-[#9B482C]"
          >
            Return home
          </Link>
          <Link
            href="/search"
            className="rounded-xl border border-[#E2DED5] bg-[#F7F5EF] px-5 py-2.5 text-sm font-medium text-[#242420] hover:border-[#9B482C]"
          >
            Search library
          </Link>
        </div>
      </div>
    </div>
  );
}
