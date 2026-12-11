import { ArrowRight } from "lucide-react";

// A price + CTA bar pinned to the bottom of the viewport on mobile/tablet
// (hidden at `lg`, where the booking card already sits in the sidebar
// column) — without it, the booking card only appears after scrolling past
// the whole description, gallery, reviews and FAQ.
export function MobileBookBar({
  price,
  priceUnit,
  ctaLabel = "Book now",
  targetId,
}: {
  price?: string;
  priceUnit?: string;
  ctaLabel?: string;
  targetId: string;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-canvas/95 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5">
        {price ? (
          <div>
            <p className="text-xl font-semibold leading-none tabular-nums tracking-tight">{price}</p>
            {priceUnit && <p className="mono-label mt-1 text-muted">{priceUnit}</p>}
          </div>
        ) : (
          <span />
        )}
        <a
          href={`#${targetId}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          {ctaLabel} <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
