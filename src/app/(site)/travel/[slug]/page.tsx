import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, breadcrumbJsonLd, productJsonLd } from "@/components/site/json-ld";
import { SITE_URL, absoluteUrl, pageOpenGraph, seoDescription } from "@/lib/seo";
import { routeService, slotService } from "@/server/modules/travel/service";
import { getCurrentUser } from "@/server/auth/guards";
import { BookTravelWidget } from "@/components/site/book-travel-widget";
import { MediaSection } from "@/components/site/media-section";
import { DetailSplit, PriceCard, DetailTag } from "@/components/site/detail-split";
import { formatINR } from "@/lib/format";
import { stockPhoto, withStockGallery } from "@/lib/stock-photos";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const route = await routeService.getBySlug(slug);
    const description = seoDescription(
      `${route.fromLocation} to ${route.toLocation} by ${route.vehicleType} — ${route.durationLabel}, from ${formatINR(route.price.toString())}`,
      route.description,
    );
    return {
      title: `${route.title} — ${formatINR(route.price.toString())}`,
      description,
      alternates: { canonical: `/travel/${slug}` },
      openGraph: pageOpenGraph({
        title: route.title,
        description,
        path: `/travel/${slug}`,
        image: route.media[0]?.url ?? stockPhoto("travel", route.title),
      }),
    };
  } catch {
    return { title: "Travel" };
  }
}

export default async function TravelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [route, user, slots] = await Promise.all([
    routeService.getBySlug(slug).catch(() => null),
    getCurrentUser(),
    slotService.listForRouteSlug(slug).catch(() => []),
  ]);
  if (!route) notFound();

  const galleryImages = withStockGallery(route.media.map((m) => m.url), "travel", route.title);

  return (
    <DetailSplit
      images={galleryImages}
      breadcrumbs={[{ label: "Travel", href: "/travel" }, { label: route.title }]}
      imageAlt={route.title}
      media={<MediaSection kind="travel" name={route.title} />}
      badge={<DetailTag>{route.mode}</DetailTag>}
      title={route.title}
      subtitle={`${route.fromLocation} → ${route.toLocation} · ${route.vehicleType} · ${route.durationLabel}`}
      price={formatINR(route.price.toString())}
      priceUnit={route.pricingUnit.replace("_", " ").toLowerCase()}
      sidebar={
        <PriceCard price={formatINR(route.price.toString())} unit={route.pricingUnit.replace("_", " ").toLowerCase()}>
          <BookTravelWidget
            routeId={route.id}
            unitPrice={route.price.toNumber()}
            capacity={route.capacity}
            isLoggedIn={Boolean(user)}
            customer={user ? { name: user.name, email: user.email, phone: user.phone } : undefined}
            slots={slots.map((slot) => ({
              id: slot.id,
              date: slot.date.toISOString(),
              departureTime: slot.departureTime,
              capacity: slot.capacity,
              bookedSeats: slot.bookedSeats,
            }))}
          />
        </PriceCard>
      }
    >
      <p className="whitespace-pre-line text-[17px] leading-relaxed text-ink/85">{route.description}</p>
      <JsonLd
        data={[
          productJsonLd({
            url: absoluteUrl(`/travel/${slug}`),
            name: route.title,
            description: `${route.fromLocation} to ${route.toLocation}. ${route.description.slice(0, 250)}`,
            images: galleryImages.map(absoluteUrl),
            price: route.price.toNumber(),
            category: "Travel",
          }),
          breadcrumbJsonLd(SITE_URL, [{ name: "Home", path: "/" }, { name: "Travel", path: "/travel" }, { name: route.title, path: `/travel/${slug}` }]),
        ]}
      />
    </DetailSplit>
  );
}
