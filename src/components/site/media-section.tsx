import { mediaFor } from "@/lib/stock-videos";
import type { StockKind } from "@/lib/stock-photos";
import { MediaBand } from "./media-band";

// "Videos & reels" band for a detail page — a featured clip with two more
// beside it, then a row of reels, picked from the item's name.
export function MediaSection({ kind, name }: { kind: StockKind; name: string }) {
  const { videos, reels } = mediaFor(kind, name);

  return (
    <MediaBand
      eyebrow="Videos & reels"
      title={
        <>
          See it <span className="text-brand">in action.</span>
        </>
      }
      description="Clips from the sky, the trails and the valley — tap any to play with sound."
      action={{ href: "/gallery", label: "Open the gallery" }}
      videos={videos}
      reels={reels}
    />
  );
}
