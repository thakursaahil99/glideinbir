import Image from "next/image";
import type { ReactNode } from "react";

// Log in / sign up / password pages: the form on the right, a photo panel
// with a line of copy on the left (desktop only).
export function AuthSplit({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-night lg:block">
        <Image
          src="/stock/fly-tandem.webp"
          alt="A tandem paraglider over the Bir valley"
          fill
          sizes="50vw"
          className="ken-burns object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white">
          <p className="mono-label text-white/60">
            <span className="text-brand">↘</span> Billing 2,400 m → Bir 1,400 m
          </p>
          <p className="mt-4 max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.04em]">
            Every booking, every flight, in one place.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-5 py-16 sm:px-8">
        <div className="w-full max-w-sm">
          <h1 className="text-4xl font-semibold tracking-[-0.04em]">{title}</h1>
          {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </div>
  );
}
