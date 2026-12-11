import { Check, X, Info, type LucideIcon } from "lucide-react";

type Variant = "includes" | "excludes" | "requirements";

const VARIANTS: Record<Variant, { icon: LucideIcon; color: string }> = {
  includes: { icon: Check, color: "bg-emerald-500/10 text-emerald-700" },
  excludes: { icon: X, color: "bg-red-500/10 text-red-600" },
  requirements: { icon: Info, color: "bg-brand/10 text-brand-dark" },
};

export function SpecList({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant: Variant;
}) {
  if (items.length === 0) return null;
  const { icon: Icon, color } = VARIANTS[variant];

  return (
    <div className="mt-10">
      <h2 className="mono-label text-muted">{title}</h2>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 py-3 text-[15px] text-ink/85">
            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${color}`}>
              <Icon className="h-3 w-3" strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
