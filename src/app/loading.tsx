export default function Loading() {
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[1260px] animate-pulse rounded-3xl px-6 py-12 sm:px-12">
        <div className="h-3 w-40 rounded bg-[#E2DED5]" />
        <div className="mt-4 h-12 w-3/4 max-w-xl rounded bg-[#E2DED5]" />
        <div className="mt-4 h-4 w-2/3 max-w-lg rounded bg-[#F0EBE1]" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="h-56 rounded-2xl bg-[#F7F5EF]" />
          <div className="h-56 rounded-2xl bg-[#F7F5EF]" />
          <div className="h-56 rounded-2xl bg-[#F7F5EF]" />
        </div>
      </div>
    </div>
  );
}
