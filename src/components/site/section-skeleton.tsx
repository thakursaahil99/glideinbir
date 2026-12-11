// Lightweight placeholder for a section streamed in via <Suspense> (FAQ,
// reviews) — keeps layout stable while its own DB query is still in
// flight, without blocking the rest of the page (gallery, price, booking
// widget) from being interactive first.
export function SectionSkeleton() {
  return (
    <div className="mt-14 animate-pulse">
      <div className="h-5 w-40 rounded bg-ink/10" />
      <div className="mt-5 space-y-3 border-t border-ink/10 pt-5">
        <div className="h-5 w-3/4 rounded bg-ink/5" />
        <div className="h-5 w-2/3 rounded bg-ink/5" />
        <div className="h-5 w-1/2 rounded bg-ink/5" />
      </div>
    </div>
  );
}
