"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { formatINR } from "@/lib/format";

// Shared pieces of the booking widgets: customers pick their own date (and
// time); the server finds or opens the matching slot.

export const inputClass =
  "mt-2 w-full rounded-lg border border-ink/15 bg-paper px-3 py-2.5 text-base outline-none transition-colors focus:border-brand focus:ring-4 focus:ring-brand/15 sm:text-sm";

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/** Today in India as YYYY-MM-DD (plus `days`). */
export function istDate(days = 0): string {
  return new Date(Date.now() + IST_OFFSET_MS + days * 86_400_000).toISOString().slice(0, 10);
}

function istNowTime(): string {
  return new Date(Date.now() + IST_OFFSET_MS).toISOString().slice(11, 16);
}

/** True when `time` on `date` is already over (India time). */
export function isPast(date: string, time: string): boolean {
  return date < istDate() || (date === istDate() && time <= istNowTime());
}

type TimeOption = { time: string; hint?: string; disabled?: boolean };

/** Standard times merged with times staff opened on that date (with seats left). */
export function buildTimeOptions(
  standard: string[],
  opened: { time: string; left: number }[],
): TimeOption[] {
  const map = new Map<string, TimeOption>(standard.map((t) => [t, { time: t }]));
  for (const o of opened) {
    map.set(o.time, { time: o.time, hint: o.left > 0 ? `${o.left} left` : "Full", disabled: o.left <= 0 });
  }
  return [...map.values()].sort((a, b) => a.time.localeCompare(b.time));
}

/** The chosen time if still bookable, else the first bookable one. */
export function pickTime(date: string, wanted: string, options: TimeOption[]): string {
  const ok = options.filter((o) => !o.disabled && !isPast(date, o.time)).map((o) => o.time);
  return ok.includes(wanted) ? wanted : (ok[0] ?? "");
}

/** "06:00" … "21:00" in `step`-minute steps. */
export function timeRange(from: string, to: string, step = 60): string[] {
  const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const out: string[] = [];
  for (let m = toMin(from); m <= toMin(to); m += step) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
}

/** 24h "14:00" → "2:00 PM". */
export function to12h(t: string): string {
  const h = Number(t.slice(0, 2));
  return `${((h + 11) % 12) + 1}:${t.slice(3)} ${h < 12 ? "AM" : "PM"}`;
}

export function DateField({
  label = "Date",
  value,
  onChange,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="mono-label text-muted">{label}</span>
      <input
        type="date"
        required
        min={istDate()}
        max={istDate(365)}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </label>
  );
}

export function TimeField({
  label = "Time",
  value,
  onChange,
  options,
  date,
  note,
  optional = false,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  options: TimeOption[];
  /** Selected date — times already past today are disabled. */
  date: string;
  note?: string;
  optional?: boolean;
}) {
  const isToday = date === istDate();
  const now = istNowTime();
  return (
    <label className="block">
      <span className="mono-label text-muted">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
        {optional && <option value="">Any time</option>}
        {options.map((o) => {
          const past = isToday && o.time <= now;
          return (
            <option key={o.time} value={o.time} disabled={o.disabled || past}>
              {to12h(o.time)}
              {past ? " · passed" : o.hint ? ` · ${o.hint}` : ""}
            </option>
          );
        })}
      </select>
      {note && <span className="mt-1.5 block text-xs text-muted">{note}</span>}
    </label>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  max,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  max: number;
}) {
  return (
    <label className="block">
      <span className="mono-label text-muted">{label}</span>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={Math.max(max, 1)}
        value={value}
        onChange={(e) => onChange(Math.min(Math.max(1, Number(e.target.value) || 1), Math.max(max, 1)))}
        className={inputClass}
      />
    </label>
  );
}

/** Phone, total, error and the submit button; posts the booking. */
export function BookingFooter({
  isLoggedIn,
  customer,
  total,
  disabled,
  validate,
  buildItems,
  submitLabel = "Book & Pay",
  loginLabel = "Log in to book",
}: {
  submitLabel?: string;
  loginLabel?: string;
  isLoggedIn: boolean;
  customer?: { name: string; email: string; phone: string | null };
  total: number;
  disabled?: boolean;
  /** Return an error message, or null when the form is complete. */
  validate: () => string | null;
  buildItems: () => unknown[];
}) {
  const router = useRouter();
  const [phone, setPhone] = useState(customer?.phone ?? "");
  const [error, setError] = useState<string | null>(null);
  const { error: showError } = useToast();
  const [isPending, startTransition] = useTransition();

  function handleBook() {
    if (!isLoggedIn || !customer) {
      router.push(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    const problem = validate() ?? (phone.trim().length < 6 ? "Please enter a valid phone number." : null);
    if (problem) {
      setError(problem);
      return;
    }
    setError(null);
    startTransition(async () => {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: buildItems(),
          customerName: customer.name,
          customerEmail: customer.email,
          customerPhone: phone.trim(),
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.success) {
        const message = body.error?.message ?? "Could not create booking. Please try again.";
        setError(message);
        showError(message);
        return;
      }
      router.push(`/booking/${body.data.id}`);
    });
  }

  return (
    <>
      {isLoggedIn && (
        <label className="block">
          <span className="mono-label text-muted">Contact phone</span>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="For booking updates"
            className={inputClass}
          />
        </label>
      )}

      <div className="flex items-baseline justify-between border-t border-dashed border-ink/20 pt-4">
        <span className="text-sm text-muted">Total</span>
        <span className="text-2xl font-semibold tabular-nums tracking-tight">{formatINR(total)}</span>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <Button className="w-full" size="lg" disabled={isPending || disabled} onClick={handleBook}>
        {isPending ? "Booking…" : isLoggedIn ? submitLabel : loginLabel}
      </Button>
    </>
  );
}

/** The first day that has an admin-opened slot, else tomorrow. */
export function firstDate(dates: string[]): string {
  const today = istDate();
  const upcoming = dates.map((d) => d.slice(0, 10)).filter((d) => d >= today).sort();
  return upcoming[0] ?? istDate(1);
}
