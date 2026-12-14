import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/card";
import { SectionHeader } from "@/components/site/section-header";
import { GalleryClient } from "@/components/media/gallery-client";
import { ALL_PHOTOS, ALL_REELS, ALL_VIDEOS, TAG_LABEL } from "@/lib/stock-videos";

export const metadata: Metadata = {
  title: "Gallery — Photos, Videos & Reels from Bir Billing",
  description:
    "Paragliding flights, Himalayan treks, camping nights, cosy stays and mountain roads — photos, videos and reels from Bir Billing and around.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const { tag } = await searchParams;
  const initialTag = tag && tag in TAG_LABEL ? (tag as keyof typeof TAG_LABEL) : "all";

  return (
    <Container className="py-16 md:py-24">
      <SectionHeader
        as="h1"
        eyebrow="Gallery"
        title={
          <>
            Bir Billing, <span className="text-brand">through the lens.</span>
          </>
        }
        description="Flights, treks, camp nights and mountain roads — photos, videos and reels. Tap anything to open it."
      />
      <div className="mt-12">
        <GalleryClient
          photos={ALL_PHOTOS}
          videos={ALL_VIDEOS}
          reels={ALL_REELS}
          tagLabels={TAG_LABEL}
          initialTag={initialTag}
        />
      </div>
      <p className="mt-12 border-t border-border pt-5 text-xs text-muted">
        Some photos and clips are from Wikimedia Commons under free licences —{" "}
        <Link href="/credits" className="underline hover:text-ink">
          see the credits
        </Link>
        .
      </p>
    </Container>
  );
}
