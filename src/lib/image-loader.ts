"use client";

// Image loader for next/image that never uses Vercel's Image Optimization
// (its monthly quota ran out and images failed with 402).
//  - Unsplash photos: resized for free by Unsplash's own CDN, per width.
//  - Everything else (our /stock WebP, uploads): served as-is.
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    // A fixed height would change the crop at every width; let CSS crop.
    url.searchParams.delete("h");
    return url.toString();
  }
  return src;
}
