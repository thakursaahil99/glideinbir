import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RatingBadge } from "./rating-badge";

// The one card every catalogue on the site uses — flights, courses, stays,
// adventures, routes, search results. Photo first, then title, a short
// description and a dashed "ticket" line with the meta and the price.
export function ListingCard({
  href,
  image,
  title,
  description,
  tag,
  meta,
  price,
  priceNote,
  rating,
  headingLevel = "h3",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  href: string;
  image: string;
  title: string;
  description?: string | null;
  tag?: string;
  meta?: string;
  price?: string;
  priceNote?: string;
  rating?: { average: number; count: number } | null;
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  const Heading = headingLevel;
  return (
    <Link href={href} className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
        <Image src={image} alt={title} fill sizes={sizes} className="object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        {tag && (
          <span className="glass mono-label absolute left-3 top-3 rounded-md px-2 py-1 text-white">{tag}</span>
        )}
        <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink shadow-sm transition-all duration-300 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
          <ArrowUpRight className="h-[18px] w-[18px]" />
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-3">
          <Heading className="text-xl font-semibold leading-snug tracking-[-0.025em] transition-colors group-hover:text-brand">
            {title}
          </Heading>
          {rating && <RatingBadge average={rating.average} count={rating.count} className="mt-1.5 shrink-0" />}
        </div>
        {description && <p className="mt-1.5 line-clamp-2 text-[15px] leading-relaxed text-muted">{description}</p>}
        {(meta || price) && (
          <div className="mt-auto pt-4">
            <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-ink/20 pt-3">
              <span className="mono-label text-muted">{meta}</span>
              {price && (
                <span className="whitespace-nowrap text-lg font-semibold tabular-nums tracking-tight">
                  {price}
                  {priceNote && <span className="ml-1 text-xs font-normal text-muted">{priceNote}</span>}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

/** Responsive grid for ListingCards. */
export function ListingGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
