import { Star } from "lucide-react";
import { clsx } from "clsx";

export function RatingBadge({
  average,
  count,
  className,
}: {
  average: number;
  count: number;
  className?: string;
}) {
  if (count === 0) return null;
  return (
    <span className={clsx("inline-flex items-center gap-1 font-mono text-xs text-ink", className)}>
      <Star className="h-3.5 w-3.5 fill-brand text-brand" strokeWidth={1.5} />
      {average.toFixed(1)}
      <span className="text-muted">({count})</span>
    </span>
  );
}
