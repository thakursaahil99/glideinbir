import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, breadcrumbJsonLd, hotelJsonLd } from "@/components/site/json-ld";
import { SITE_URL, absoluteUrl, pageOpenGraph, seoDescription } from "@/lib/seo";
import { reviewService } from "@/server/modules/review/service";
import { hotelService } from "@/server/modules/hotel/service";
import { getCurrentUser } from "@/server/auth/guards";
import { Container } from "@/components/ui/card";
import { BookHotelWidget } from "@/components/site/book-hotel-widget";
import { MediaSection } from "@/components/site/media-section";
import { DetailSplit, PriceCard } from "@/components/site/detail-split";
import { ReviewsSection } from "@/components/site/reviews-section";
import { FaqSection } from "@/components/site/faq-section";
import { SectionSkeleton } from "@/components/site/section-skeleton";
import { MobileBookBar } from "@/components/site/mobile-book-bar";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { formatINR } from "@/lib/format";
import { ArrowDown } from "lucide-react";
import { stockPhoto, withStockGallery } from "@/lib/stock-photos";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const hotel = await hotelService.getBySlug(slug);
    const cheapest = hotel.rooms.reduce<(typeof hotel.rooms)[number]["pricePerNight"] | null>(
      (min, r) => (min === null || r.pricePerNight.lt(min) ? r.pricePerNight : min),
      null,
    );
    const description = seoDescription(`Stay at ${hotel.name} in ${hotel.city}, Bir Billing, Himachal`, hotel.description);
    return {
      title: cheapest
        ? `${hotel.name}, Bir Billing — Rooms from ${formatINR(cheapest.toString())}`
        : `${hotel.name} — Hotel in Bir Billing`,
      description,
      alternates: { canonical: `/hotels/${slug}` },
      openGraph: pageOpenGraph({
        title: hotel.name,
        description,
        path: `/hotels/${slug}`,
        image: hotel.media[0]?.url ?? stockPhoto("hotel", hotel.name),
      }),
    };
  } catch {
    return { title: "Hotels" };
  }
}

export default async function HotelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [hotel, user] = await Promise.all([
    hotelService.getBySlug(slug).catch(() => null),
    getCurrentUser(),
  ]);
  if (!hotel) notFound();

  const galleryImages = withStockGallery(hotel.media.map((m) => m.url), "hotel", hotel.name);
  const rating = await reviewService.listApproved("HOTEL", hotel.id).catch(() => null);
  const cheapestRoom =
    hotel.rooms.length > 0
      ? hotel.rooms.reduce((min, r) => (r.pricePerNight.lt(min.pricePerNight) ? r : min))
      : null;

  return (
    <>
      <DetailSplit
        images={galleryImages}
        breadcrumbs={[{ label: "Hotels", href: "/hotels" }, { label: hotel.name }]}
        imageAlt={hotel.name}
        title={hotel.name}
        subtitle={`${hotel.address}, ${hotel.city}`}
        sidebar={
          <PriceCard
            label="Rooms from"
            price={cheapestRoom ? formatINR(cheapestRoom.pricePerNight.toString()) : undefined}
            unit="per night"
          >
            <dl className="divide-y divide-border">
              <div className="flex items-baseline justify-between gap-4 pb-3">
                <dt className="mono-label text-muted">Check-in</dt>
                <dd className="font-mono text-sm">{hotel.checkInTime}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="mono-label text-muted">Check-out</dt>
                <dd className="font-mono text-sm">{hotel.checkOutTime}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="mono-label text-muted">Location</dt>
                <dd className="text-right text-sm">{hotel.city}</dd>
              </div>
            </dl>
            {hotel.amenities.length > 0 && (
              <div className="mt-3 border-t border-border pt-4">
                <p className="mono-label text-muted">Amenities</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {hotel.amenities.map(({ amenity }) => (
                    <li key={amenity.id} className="rounded-md bg-surface px-2 py-1 text-xs text-ink/80">
                      {amenity.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {hotel.rooms.length > 0 && (
              <a
                href="#rooms"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Choose a room <ArrowDown className="h-4 w-4" />
              </a>
            )}
          </PriceCard>
        }
      >
        <p className="whitespace-pre-line text-[17px] leading-relaxed text-ink/85">{hotel.description}</p>
      </DetailSplit>

      <JsonLd
        data={[
          hotelJsonLd({
            url: absoluteUrl(`/hotels/${slug}`),
            name: hotel.name,
            description: hotel.description.slice(0, 300),
            images: galleryImages.map(absoluteUrl),
            address: hotel.address,
            city: hotel.city,
            latitude: hotel.latitude?.toNumber(),
            longitude: hotel.longitude?.toNumber(),
            checkInTime: hotel.checkInTime,
            checkOutTime: hotel.checkOutTime,
            cheapestPrice: cheapestRoom?.pricePerNight.toNumber(),
            rating,
          }),
          breadcrumbJsonLd(SITE_URL, [{ name: "Home", path: "/" }, { name: "Hotels", path: "/hotels" }, { name: hotel.name, path: `/hotels/${slug}` }]),
        ]}
      />

      <section className="border-t border-border bg-surface">
        <Container className="py-16 md:py-20">
          <ScrollReveal>
            <p className="mono-label flex items-center gap-3 text-muted">
              <span aria-hidden className="h-px w-8 bg-current opacity-50" />
              Rooms &amp; availability
            </p>
            <h2 id="rooms" className="mt-5 scroll-mt-24 text-4xl font-semibold tracking-[-0.04em]">
              Pick your room.
            </h2>
            <div className="mt-10">
              {hotel.rooms.length === 0 ? (
                <p className="text-muted">No rooms are listed for this hotel yet.</p>
              ) : (
                <BookHotelWidget
                  hotelId={hotel.id}
                  isLoggedIn={Boolean(user)}
                  customer={user ? { name: user.name, email: user.email, phone: user.phone } : undefined}
                  rooms={hotel.rooms.map((room) => ({
                    id: room.id,
                    name: room.name,
                    type: room.type,
                    occupancyAdults: room.occupancyAdults,
                    occupancyChildren: room.occupancyChildren,
                    pricePerNight: room.pricePerNight.toNumber(),
                    totalRooms: room.totalRooms,
                    image: room.media[0]?.url ?? stockPhoto("room", room.name),
                  }))}
                />
              )}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      <Container className="max-w-[880px] pb-20">
        <Suspense fallback={<SectionSkeleton />}>
          <FaqSection category="HOTEL" targetId={hotel.id} />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ReviewsSection targetType="HOTEL" targetId={hotel.id} />
        </Suspense>
      </Container>

      <MediaSection kind="hotel" name={hotel.name} />

      {cheapestRoom && (
        <>
          <div className="h-20 lg:hidden" />
          <MobileBookBar
            price={`From ${formatINR(cheapestRoom.pricePerNight.toString())}`}
            priceUnit="per night"
            ctaLabel="View rooms"
            targetId="rooms"
          />
        </>
      )}
    </>
  );
}
