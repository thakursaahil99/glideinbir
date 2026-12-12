import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, breadcrumbJsonLd, productJsonLd } from "@/components/site/json-ld";
import { SITE_URL, absoluteUrl, pageOpenGraph, seoDescription } from "@/lib/seo";
import { itemService, slotService } from "@/server/modules/adventure/service";
import { getCurrentUser } from "@/server/auth/guards";
import { BookAdventureWidget } from "@/components/site/book-adventure-widget";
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
    const item = await itemService.getBySlug(slug);
    const description = seoDescription(
      `${item.title} in ${item.location}, Bir Billing, Himachal — ${item.durationLabel}, from ${formatINR(item.price.toString())}`,
      item.shortDescription ?? item.description,
    );
    return {
      title: `${item.title} in Bir Billing — ${formatINR(item.price.toString())}`,
      description,
      alternates: { canonical: `/adventure/${slug}` },
      openGraph: pageOpenGraph({
        title: item.title,
        description,
        path: `/adventure/${slug}`,
        image: item.media[0]?.url ?? stockPhoto("adventure", item.title),
      }),
    };
  } catch {
    return { title: "Adventure" };
  }
}

export default async function AdventureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [item, user, slots] = await Promise.all([
    itemService.getBySlug(slug).catch(() => null),
    getCurrentUser(),
    slotService.listForItemSlug(slug).catch(() => []),
  ]);
  if (!item) notFound();

  const galleryImages = withStockGallery(item.media.map((m) => m.url), "adventure", item.title);

  return (
    <DetailSplit
      images={galleryImages}
      breadcrumbs={[{ label: "Adventure", href: "/adventure" }, { label: item.title }]}
      imageAlt={item.title}
      media={<MediaSection kind="adventure" name={item.title} />}
      badge={<DetailTag>{item.category.name}</DetailTag>}
      title={item.title}
      subtitle={`${item.location} · ${item.durationLabel}`}
      price={formatINR(item.price.toString())}
      priceUnit={item.pricingUnit.replace("_", " ").toLowerCase()}
      sidebar={
        <PriceCard price={formatINR(item.price.toString())} unit={item.pricingUnit.replace("_", " ").toLowerCase()}>
          <BookAdventureWidget
            itemId={item.id}
            unitPrice={item.price.toNumber()}
            pricingUnit={item.pricingUnit}
            isLoggedIn={Boolean(user)}
            customer={user ? { name: user.name, email: user.email, phone: user.phone } : undefined}
            slots={slots.map((slot) => ({
              id: slot.id,
              date: slot.date.toISOString(),
              capacity: slot.capacity,
              bookedUnits: slot.bookedUnits,
            }))}
          />
        </PriceCard>
      }
    >
      <p className="whitespace-pre-line text-[17px] leading-relaxed text-ink/85">{item.description}</p>
      <JsonLd
        data={[
          productJsonLd({
            url: absoluteUrl(`/adventure/${slug}`),
            name: item.title,
            description: item.shortDescription ?? item.description.slice(0, 300),
            images: galleryImages.map(absoluteUrl),
            price: item.price.toNumber(),
            category: "Adventure",
          }),
          breadcrumbJsonLd(SITE_URL, [{ name: "Home", path: "/" }, { name: "Adventure", path: "/adventure" }, { name: item.title, path: `/adventure/${slug}` }]),
        ]}
      />
    </DetailSplit>
  );
}
