import type { Metadata } from "next";
import { Container } from "@/components/ui/card";
import { MEDIA_VIDEOS } from "@/content/media-videos";
import { PHOTO_CREDITS } from "@/content/photo-credits";

export const metadata: Metadata = {
  title: "Photo & video credits",
  description: "Credits and licences for the stock photos and videos used on Glideinbir.",
  alternates: { canonical: "/credits" },
  robots: { index: false, follow: true },
};

// Creative Commons licences require attribution; it is given here instead of
// being printed over the photos and videos.
export default function CreditsPage() {
  return (
    <Container className="max-w-[920px] py-16 md:py-24">
      <p className="mono-label text-muted">Credits</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em]">Photo &amp; video credits</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Some photos and videos on this site are from Wikimedia Commons and are used under the licences listed
        below. Thank you to every creator.
      </p>

      <h2 className="mt-12 text-2xl font-semibold tracking-tight">Videos</h2>
      <ul className="mt-4 divide-y divide-border border-y border-border text-sm">
        {MEDIA_VIDEOS.map((v) => (
          <li key={v.id} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
            <span className="font-medium">{v.label}</span>
            <span className="text-muted">
              {v.credit} ·{" "}
              <a href={v.page} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand">
                Source
              </a>
            </span>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-2xl font-semibold tracking-tight">Photos</h2>
      <ul className="mt-4 divide-y divide-border border-y border-border text-sm">
        {PHOTO_CREDITS.map((p) => (
          <li key={p.file} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
            <span className="font-mono text-xs">{p.file}</span>
            <span className="text-muted">
              {p.author} · {p.licence} ·{" "}
              <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand">
                Source
              </a>
            </span>
          </li>
        ))}
      </ul>
    </Container>
  );
}
