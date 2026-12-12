import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { packageService, slotService } from "@/server/modules/paragliding/service";
import { getCurrentUser } from "@/server/auth/guards";
import { BookParaglidingWidget } from "@/components/site/book-paragliding-widget";
import { MediaSection } from "@/components/site/media-section";
import { DetailSplit, PriceCard, DetailTag } from "@/components/site/detail-split";
import { ReviewsSection } from "@/components/site/reviews-section";
import { FaqSection } from "@/components/site/faq-section";
import { SectionSkeleton } from "@/components/site/section-skeleton";
import { JsonLd, breadcrumbJsonLd, productJsonLd } from "@/components/site/json-ld";
import { SITE_URL, absoluteUrl, pageOpenGraph, seoDescription } from "@/lib/seo";
import { reviewService } from "@/server/modules/review/service";
import { formatINR } from "@/lib/format";
import { stockPhoto, withStockGallery } from "@/lib/stock-photos";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const pkg = await packageService.getBySlug(slug);
    const description = seoDescription(
      `${pkg.title}: tandem paragliding in Bir Billing, Himachal — about ${pkg.durationMinutes} min in the air for ${formatINR(pkg.price.toString())}`,
      pkg.shortDescription,
      "Reserve parachute on every flight; book on WhatsApp",
    );
    return {
      title: `${pkg.title} in Bir Billing — ${formatINR(pkg.price.toString())}`,
      description,
      alternates: { canonical: `/paragliding/${slug}` },
      openGraph: pageOpenGraph({
        title: pkg.title,
        description,
        path: `/paragliding/${slug}`,
        image: pkg.media[0]?.url ?? stockPhoto("paragliding", pkg.title),
      }),
    };
  } catch {
    return { title: "Paragliding" };
  }
}

export default async function ParaglidingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [pkg, user, slots] = await Promise.all([
    packageService.getBySlug(slug).catch(() => null),
    getCurrentUser(),
    slotService.listForPackageSlug(slug).catch(() => []),
  ]);
  if (!pkg) notFound();

  const galleryImages = withStockGallery(pkg.media.map((m) => m.url), "paragliding", pkg.title);
  const rating = await reviewService.listApproved("PARAGLIDING", pkg.id).catch(() => null);

  return (
    <DetailSplit
      images={galleryImages}
      breadcrumbs={[{ label: "Paragliding", href: "/paragliding" }, { label: pkg.title }]}
      imageAlt={pkg.title}
      media={<MediaSection kind="paragliding" name={pkg.title} />}
      badge={<DetailTag>{pkg.flightType.replace("_", " ")}</DetailTag>}
      title={pkg.title}
      subtitle={`${pkg.location} · ${pkg.durationMinutes} minutes`}
      price={formatINR(pkg.price.toString())}
      priceUnit="per person"
      sidebar={
        <PriceCard price={formatINR(pkg.price.toString())} unit="per person">
          <BookParaglidingWidget
            packageId={pkg.id}
            pricePerPerson={pkg.price.toNumber()}
            isLoggedIn={Boolean(user)}
            customer={user ? { name: user.name, email: user.email, phone: user.phone } : undefined}
            slots={slots.map((slot) => ({
              id: slot.id,
              date: slot.date.toISOString(),
              startTime: slot.startTime,
              capacity: slot.capacity,
              bookedSeats: slot.bookedSeats,
            }))}
          />
        </PriceCard>
      }
    >
      <p className="whitespace-pre-line text-[17px] leading-relaxed text-ink/85">{pkg.description}</p>

      {pkg.safetyInfo && (
        <div className="mt-10 rounded-xl border border-brand/25 bg-brand/[0.06] p-6">
          <h2 className="mono-label text-brand-dark">Safety information</h2>
          <p className="mt-3 leading-relaxed text-ink/80">{pkg.safetyInfo}</p>
        </div>
      )}

      <Suspense fallback={<SectionSkeleton />}>
        <FaqSection category="PARAGLIDING" targetId={pkg.id} />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <ReviewsSection targetType="PARAGLIDING" targetId={pkg.id} />
      </Suspense>
      <JsonLd
        data={[
          productJsonLd({
            url: absoluteUrl(`/paragliding/${slug}`),
            name: pkg.title,
            description: pkg.shortDescription ?? pkg.description.slice(0, 300),
            images: galleryImages.map(absoluteUrl),
            price: pkg.price.toNumber(),
            category: "Paragliding",
            rating,
          }),
          breadcrumbJsonLd(SITE_URL, [{ name: "Home", path: "/" }, { name: "Paragliding", path: "/paragliding" }, { name: pkg.title, path: `/paragliding/${slug}` }]),
        ]}
      />
    </DetailSplit>
  );
}
