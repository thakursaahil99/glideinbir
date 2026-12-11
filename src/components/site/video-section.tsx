import { Container } from "@/components/ui/card";
import { SectionHeader } from "./section-header";

// "Watch a flight" — embeds a YouTube video when NEXT_PUBLIC_FLIGHT_VIDEO_ID
// is set (the id is the bit after ?v= in a YouTube URL). Renders nothing
// when unset, so the homepage stays clean until there's a video to show.
export function VideoSection({ videoId }: { videoId?: string }) {
  if (!videoId) return null;

  return (
    <section className="bg-night text-white">
      <Container className="py-20">
        <SectionHeader onDark eyebrow="See it first" title="Watch a flight over Bir Billing" />
        <div className="mt-10 overflow-hidden rounded-xl border border-white/10 bg-black">
          <div className="relative aspect-video">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`}
              title="Paragliding in Bir Billing"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
