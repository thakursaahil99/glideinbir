import type { ReactNode } from "react";
import { Container } from "@/components/ui/card";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { PhotoMosaic } from "@/components/media/photo-mosaic";
import { ReelsStrip } from "@/components/media/reels-strip";
import { VideoShowcase } from "@/components/media/video-showcase";
import type { MediaVideo } from "@/content/media-videos";
import { SectionHeader } from "./section-header";

// The light "photos, videos & reels" band shared by the homepage, every
// catalogue page and every detail page.
export function MediaBand({
  index,
  eyebrow,
  title,
  description,
  action,
  photos = [],
  photosHref,
  videos = [],
  reels = [],
  reelsTitle = "Reels",
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  action?: { href: string; label: string };
  photos?: string[];
  photosHref?: string;
  videos?: MediaVideo[];
  reels?: MediaVideo[];
  reelsTitle?: string;
}) {
  if (photos.length === 0 && videos.length === 0 && reels.length === 0) return null;

  return (
    <section className="relative overflow-hidden border-y border-border bg-surface py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_0%_0%,rgb(255_106_0/0.12),transparent_62%),radial-gradient(50%_70%_at_100%_100%,rgb(56_189_248/0.12),transparent_62%)]"
      />
      <Container className="relative">
        <ScrollReveal>
          <SectionHeader
            index={index}
            eyebrow={eyebrow}
            title={title}
            description={description}
            action={action}
          />
        </ScrollReveal>

        {photos.length > 0 && (
          <ScrollReveal className="mt-12">
            <PhotoMosaic photos={photos} href={photosHref} />
          </ScrollReveal>
        )}

        {videos.length > 0 && (
          <ScrollReveal className="mt-4">
            <VideoShowcase items={videos} />
          </ScrollReveal>
        )}

        {reels.length > 0 && (
          <ScrollReveal className="mt-16">
            <p className="mono-label mb-5 flex items-center gap-3 text-muted">
              <span aria-hidden className="h-px w-8 bg-current opacity-50" />
              {reelsTitle}
            </p>
            <ReelsStrip items={reels} />
          </ScrollReveal>
        )}
      </Container>
    </section>
  );
}
