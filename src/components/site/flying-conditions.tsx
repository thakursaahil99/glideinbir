import { getFlyingConditions } from "@/server/lib/weather";
import { clsx } from "clsx";

const DOT_COLOR = {
  good: "bg-emerald-400",
  moderate: "bg-amber-400",
  poor: "bg-red-500",
};

// Live readout from the takeoff, styled like a flight instrument strip.
export async function FlyingConditions() {
  const conditions = await getFlyingConditions();
  if (!conditions) return null;

  const cells = [
    { label: "Wind", value: `${conditions.windKmh} km/h` },
    { label: "Temp", value: `${conditions.temperatureC}°C` },
    { label: "Sky", value: conditions.conditionLabel },
  ];

  return (
    <div className="glass inline-flex flex-wrap items-stretch overflow-hidden rounded-xl text-white">
      <div className="flex items-center gap-2.5 border-r border-white/15 px-4 py-3">
        <span className="relative flex h-2 w-2">
          <span className={clsx("ping-soft absolute inline-flex h-full w-full rounded-full", DOT_COLOR[conditions.flyability])} />
          <span className={clsx("relative inline-flex h-2 w-2 rounded-full", DOT_COLOR[conditions.flyability])} />
        </span>
        <div className="leading-tight">
          <p className="mono-label text-white/55">Live · Billing</p>
          <p className="mt-1 text-sm font-semibold">{conditions.flyabilityLabel}</p>
        </div>
      </div>
      {cells.map((c) => (
        <div key={c.label} className="border-r border-white/15 px-4 py-3 leading-tight last:border-r-0">
          <p className="mono-label text-white/55">{c.label}</p>
          <p className="mt-1 font-mono text-sm">{c.value}</p>
        </div>
      ))}
      <p className="w-full border-t border-white/15 px-4 py-1.5 text-[11px] text-white/50">
        The final call on any flight is your pilot&apos;s.
      </p>
    </div>
  );
}
