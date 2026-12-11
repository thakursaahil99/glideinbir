import Link from "next/link";
import { clsx } from "clsx";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

// Section opener used across the site: a mono "instrument" eyebrow (with an
// optional orange index like 01), a large tight heading, an optional lead
// paragraph and an optional link that sits at the right on wide screens.
// Highlight a word in `title` with <span className="text-brand">.
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  onDark = false,
  action,
  as: Heading = "h2",
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
  action?: { href: string; label: string };
  as?: "h1" | "h2";
}) {
  const centered = align === "center";
  return (
    <div
      className={clsx(
        "flex flex-wrap gap-x-10 gap-y-6",
        centered ? "flex-col items-center text-center" : "items-end justify-between",
      )}
    >
      <div className={clsx(centered && "flex flex-col items-center")}>
        <p className={clsx("mono-label flex items-center gap-3", onDark ? "text-white/55" : "text-muted")}>
          {index && <span className="text-brand">{index}</span>}
          <span aria-hidden className="h-px w-8 bg-current opacity-50" />
          {eyebrow}
        </p>
        <Heading
          className={clsx(
            "mt-5 max-w-3xl text-[clamp(2.1rem,4.6vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.04em]",
            onDark && "text-white",
          )}
        >
          {title}
        </Heading>
        {description && (
          <p className={clsx("mt-5 max-w-xl text-lg leading-relaxed", onDark ? "text-white/65" : "text-muted")}>
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className={clsx(
            "group inline-flex shrink-0 items-center gap-2 text-sm font-semibold",
            onDark ? "text-white" : "text-ink",
          )}
        >
          <span className="link-draw">{action.label}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-current/20 transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      )}
    </div>
  );
}
