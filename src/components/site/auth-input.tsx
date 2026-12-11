import { useId, type InputHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";

export function AuthInput({
  label,
  icon: Icon,
  id,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; icon: LucideIcon }) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div>
      <label htmlFor={inputId} className="mono-label text-muted">
        {label}
      </label>
      <div className="relative mt-2">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          id={inputId}
          {...props}
          className="w-full rounded-lg border border-ink/15 bg-paper py-3 pl-10 pr-3 text-base outline-none transition-colors focus:border-brand focus:ring-4 focus:ring-brand/15 sm:text-sm"
        />
      </div>
    </div>
  );
}
