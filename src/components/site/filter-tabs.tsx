import Link from "next/link";
import { clsx } from "clsx";

// Segmented filter for catalogue pages (flight type, category, bus/taxi).
// Plain links, so filtering stays server-rendered and shareable by URL.
export function FilterTabs({
  items,
  label,
}: {
  items: { href: string; label: string; active: boolean }[];
  label: string;
}) {
  return (
    <nav aria-label={label} className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <div className="inline-flex gap-1 rounded-xl border border-border bg-paper p-1">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            scroll={false}
            aria-current={item.active ? "page" : undefined}
            className={clsx(
              "whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              item.active ? "bg-ink text-white" : "text-muted hover:bg-surface hover:text-ink",
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

/** The bar above a catalogue grid: a mono count on the left, filters on the right. */
export function CatalogueBar({ count, noun, children }: { count: number; noun: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col-reverse gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="mono-label text-muted">
        <span className="text-ink">{String(count).padStart(2, "0")}</span> {noun}
        {count === 1 ? "" : "s"} available
      </p>
      {children}
    </div>
  );
}
