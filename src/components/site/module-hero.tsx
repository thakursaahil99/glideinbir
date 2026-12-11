import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/card";

// Photo-backed opener for every section page (the homepage has its own).
// Copy sits at the bottom-left over a dark fade; `highlights` become a row
// of instrument-style specs under a hairline.
export function ModuleHero({
  image,
  imageAlt,
  index,
  eyebrow,
  title,
  subtitle,
  highlights,
  extra,
}: {
  image: string;
  imageAlt: string;
  /** Section number shown in orange before the eyebrow, e.g. "01". */
  index?: string;
  eyebrow?: string;
  title: string;
  subtitle: string;
  highlights?: string[];
  /** Optional extra content (e.g. a live-conditions widget) under the specs. */
  extra?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[58vh] items-end overflow-hidden bg-night md:min-h-[66vh]">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="ken-burns -z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 to-transparent" />

      <Container className="pb-12 pt-28 text-white md:pb-16">
        {(index || eyebrow) && (
          <p className="mono-label flex items-center gap-3 text-white/70">
            {index && <span className="text-brand">{index}</span>}
            <span aria-hidden className="h-px w-8 bg-white/50" />
            {eyebrow}
          </p>
        )}
        <h1 className="mt-5 max-w-4xl text-[clamp(2.75rem,7.5vw,6.25rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{subtitle}</p>
        {highlights && highlights.length > 0 && (
          <ul className="mt-9 flex max-w-4xl flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-5">
            {highlights.map((h) => (
              <li key={h} className="mono-label flex items-center gap-2.5 text-white/85">
                <span aria-hidden className="h-1.5 w-1.5 bg-brand" />
                {h}
              </li>
            ))}
          </ul>
        )}
        {extra && <div className="mt-6">{extra}</div>}
      </Container>
    </section>
  );
}
