import Link from "next/link";
import { clsx } from "clsx";

// A canopy arc with its lines running down to the pilot — the site's mark.
export function WingMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <path
        d="M3.5 12.5Q16 1.5 28.5 12.5"
        fill="none"
        stroke="var(--color-brand)"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M5.5 13.2 16 25.5M26.5 13.2 16 25.5M11 8.6 16 25.5M21 8.6 16 25.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.55"
      />
      <circle cx="16" cy="26.6" r="2.3" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Glideinbir — home"
      className={clsx(
        "group inline-flex items-center gap-2 whitespace-nowrap text-[1.3rem] font-semibold tracking-[-0.04em]",
        onDark ? "text-white" : "text-ink",
        className,
      )}
    >
      <WingMark className="h-7 w-7 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-[-6deg]" />
      <span>
        Glide<span className="text-brand">in</span>bir
      </span>
    </Link>
  );
}

