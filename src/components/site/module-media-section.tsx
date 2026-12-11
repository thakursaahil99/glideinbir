import type { ReactNode } from "react";
import { moduleMedia } from "@/lib/stock-videos";
import type { VideoTag } from "@/content/media-videos";
import { MediaBand } from "./media-band";

// "Photos, videos & reels" band for a catalogue page (paragliding, courses,
// stays, adventure, travel) — a photo mosaic, a featured clip with two more
// beside it and a row of reels, all picked by the module's tags.
export function ModuleMediaSection({
  tags,
  eyebrow = "Photos & videos",
  title,
  description,
}: {
  tags: VideoTag[];
  eyebrow?: string;
  title: ReactNode;
  description: string;
}) {
  const { photos, videos, reels } = moduleMedia(tags);
  const galleryHref = `/gallery?tag=${tags[0]}`;

  return (
    <MediaBand
      eyebrow={eyebrow}
      title={title}
      description={description}
      action={{ href: galleryHref, label: "Open the gallery" }}
      photos={photos}
      photosHref={galleryHref}
      videos={videos}
      reels={reels}
    />
  );
}
