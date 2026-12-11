import { ALL_PHOTOS, ALL_REELS, ALL_VIDEOS } from "@/lib/stock-videos";
import { MediaBand } from "./media-band";

// Homepage "Moments from Bir": a photo mosaic, a featured flight video with
// two more clips, and a row of reels.
export function MomentsSection({ index }: { index?: string }) {
  const featured = ["billing-glide", "paragliding-india", "deodar-meadow"]
    .map((id) => ALL_VIDEOS.find((v) => v.id === id))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));
  const reels = ["shishiku-glide", "kullu-bike", "goats", "sundarnagar-road", "landscape-reel", "palanquin"]
    .map((id) => ALL_REELS.find((v) => v.id === id))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));
  const mosaic = [
    "fly-bir-hp",
    "bir-dhauladhar",
    "camp-triund",
    "stay-cottage",
    "school-pilots",
    "trek-triund-hill",
    "bir-monastery",
  ]
    .map((name) => ALL_PHOTOS.find((p) => p.src.endsWith(`/${name}.webp`))?.src)
    .filter((src): src is string => Boolean(src));

  return (
    <MediaBand
      index={index}
      eyebrow="Moments from Bir"
      title={
        <>
          Sky, trails <span className="text-brand">&amp; campfires.</span>
        </>
      }
      description="Photos, videos and reels from the launch, the valley and the road in."
      action={{ href: "/gallery", label: "Open the gallery" }}
      photos={mosaic}
      videos={featured}
      reels={reels}
      reelsTitle="Reels from the valley"
    />
  );
}
