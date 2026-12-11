import Link from "next/link";
import type { Metadata } from "next";
import { Search } from "lucide-react";
import { searchService } from "@/server/modules/search/service";
import { Container } from "@/components/ui/card";
import { ListingCard, ListingGrid } from "@/components/site/listing-card";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const results = query ? await searchService.search(query) : [];

  return (
    <Container className="py-16 md:py-24">
      <p className="mono-label flex items-center gap-3 text-muted">
        <span aria-hidden className="h-px w-8 bg-current opacity-50" />
        Search
      </p>
      <form action="/search" className="mt-6 flex items-center gap-3 border-b-2 border-ink pb-3">
        <Search className="h-7 w-7 shrink-0 text-brand" />
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Flights, courses, stays, treks…"
          aria-label="Search"
          className="w-full bg-transparent text-3xl font-semibold tracking-[-0.03em] outline-none placeholder:text-ink/25 md:text-5xl"
        />
      </form>
      <h1 className="mono-label mt-5 text-muted">
        {query
          ? `${results.length} result${results.length === 1 ? "" : "s"} for “${query}”`
          : "Search across paragliding, school, hotels, adventure, and travel."}
      </h1>

      {query && results.length === 0 && (
        <p className="mt-12 max-w-xl text-lg text-muted">
          Nothing matched &ldquo;{query}&rdquo;. Try a shorter or different word, or browse{" "}
          <Link href="/paragliding" className="text-brand hover:underline">
            Paragliding
          </Link>
          ,{" "}
          <Link href="/hotels" className="text-brand hover:underline">
            Hotels
          </Link>
          , or{" "}
          <Link href="/adventure" className="text-brand hover:underline">
            Adventure
          </Link>{" "}
          directly.
        </p>
      )}

      {results.length > 0 && (
        <div className="mt-12">
          <ListingGrid>
            {results.map((result) => (
              <ListingCard
                key={result.href}
                headingLevel="h2"
                href={result.href}
                image={result.image}
                title={result.title}
                tag={result.typeLabel}
                meta={result.meta}
              />
            ))}
          </ListingGrid>
        </div>
      )}
    </Container>
  );
}
