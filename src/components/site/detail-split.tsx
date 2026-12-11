import type { ReactNode } from "react";
import { Container } from "@/components/ui/card";
import { PhotoGallery } from "./photo-gallery";
import { MobileBookBar } from "./mobile-book-bar";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

// Shared detail-page shell: breadcrumbs and a large title block on top, then
// two columns — gallery + description on the left, the booking card on the
// right. Deliberately no sticky positioning or viewport-height-locked
// elements: those caused a nested scrollbar inside the column on tall
// content. Everything scrolls with the page.
//
// `price`/`priceUnit` are optional — when given, a bar pinned to the bottom
// of the screen on mobile (where the sidebar sits below all the content)
// shows the price and jumps straight to the booking card.
export function DetailSplit({
  images,
  imageAlt,
  badge,
  title,
  subtitle,
  children,
  sidebar,
  price,
  priceUnit,
  breadcrumbs,
  media,
}: {
  images: string[];
  imageAlt: string;
  badge?: ReactNode;
  title: string;
  subtitle: string;
  children: ReactNode;
  sidebar: ReactNode;
  price?: string;
  priceUnit?: string;
  breadcrumbs?: Crumb[];
  /** Full-width band under the two-column row (photos / videos / reels). */
  media?: ReactNode;
}) {
  return (
    <>
      <Container className="pb-20 pt-8 md:pt-10">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <header className="max-w-4xl">
          {badge}
          <h1 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.045em]">
            {title}
          </h1>
          <p className="mono-label mt-5 text-muted">{subtitle}</p>
        </header>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <PhotoGallery images={images} alt={imageAlt} />
            <div className="mt-10 max-w-3xl">{children}</div>
          </div>
          <aside id="book" className="scroll-mt-24">
            {sidebar}
          </aside>
        </div>
      </Container>

      {media}

      {price && (
        <>
          {/* Keeps the fixed bar from covering the page's last content. */}
          <div className="h-20 lg:hidden" />
          <MobileBookBar price={price} priceUnit={priceUnit} targetId="book" />
        </>
      )}
    </>
  );
}

/** The booking column's card: a price header over the booking widget. */
export function PriceCard({
  price,
  unit,
  label = "Price",
  children,
}: {
  price?: string;
  unit?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/10 bg-paper shadow-[0_30px_60px_-40px_rgb(23_19_15/0.45)]">
      {price && (
        <div className="flex items-end justify-between gap-4 border-b border-dashed border-ink/15 bg-surface/60 px-6 py-5">
          <div>
            <p className="mono-label text-muted">{label}</p>
            <p className="mt-1.5 text-3xl font-semibold tabular-nums tracking-tight">{price}</p>
          </div>
          {unit && <p className="mono-label pb-1.5 text-muted">{unit}</p>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}

/** Small mono chip used above detail-page titles (flight type, level…). */
export function DetailTag({ children }: { children: ReactNode }) {
  return (
    <span className="mono-label inline-flex items-center gap-2 rounded-md bg-brand/10 px-2.5 py-1.5 text-brand-dark">
      <span aria-hidden className="h-1.5 w-1.5 bg-brand" />
      {children}
    </span>
  );
}
