import type { Metadata } from "next";

// The one place the site's public address is decided. Canonical URLs, the
// sitemap, robots.txt, Open Graph and structured data all build from this,
// so Google only ever sees glideinbir.com. Set NEXT_PUBLIC_SITE_URL to
// override it (for example http://localhost:3000 in local dev).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://glideinbir.com").replace(/\/+$/, "");

// Uploaded media is stored as "/uploads/…" while stock photos are already
// absolute — schema.org and Open Graph both need absolute URLs.
export function absoluteUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

// Builds a search-result description from sentences, most important first:
// joins them, collapses whitespace, and cuts at a word boundary so Google
// shows the whole thing (it truncates around 160 characters).
export function seoDescription(...parts: (string | null | undefined | false)[]): string {
  const text = parts
    .filter((p): p is string => typeof p === "string" && p.trim().length > 0)
    .map((p) => p.trim().replace(/\s+/g, " "))
    .map((p) => (/[.!?]$/.test(p) ? p : `${p}.`))
    .join(" ");
  if (text.length <= 160) return text;
  const cut = text.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "")}…`;
}

// Setting openGraph on a page replaces the layout's whole openGraph object
// (Next merges metadata shallowly), so siteName/locale/type are repeated
// here to keep every shared link a complete card with its own photo.
export function pageOpenGraph(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    siteName: "Glideinbir",
    locale: "en_IN",
    title: opts.title,
    description: opts.description,
    url: absoluteUrl(opts.path),
    ...(opts.image ? { images: [{ url: absoluteUrl(opts.image) }] } : {}),
  };
}
