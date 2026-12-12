import { Suspense } from "react";
import type { Metadata } from "next";
import { packageService } from "@/server/modules/paragliding/service";
import { Container } from "@/components/ui/card";
import { formatINR } from "@/lib/format";
import { ModuleHero } from "@/components/site/module-hero";
import { ModuleInfo } from "@/components/site/module-info";
import { ModuleMediaSection } from "@/components/site/module-media-section";
import { ListingCard, ListingGrid } from "@/components/site/listing-card";
import { CatalogueBar, FilterTabs } from "@/components/site/filter-tabs";
import { FlyingConditions } from "@/components/site/flying-conditions";
import { reviewService } from "@/server/modules/review/service";
import { stockPhoto } from "@/lib/stock-photos";

export const metadata: Metadata = {
  title: "Tandem Paragliding in Bir Billing",
  description:
    "Book tandem paragliding flights in Bir Billing, Himachal Pradesh — from a 15-minute joy ride to a full cross-country flight with BPA-certified pilots. Real-time slot availability, instant booking.",
  alternates: { canonical: "/paragliding" },
};

const FLIGHT_TYPES = [
  { value: undefined, label: "All flights" },
  { value: "TANDEM", label: "Tandem" },
  { value: "SOLO", label: "Solo" },
  { value: "CROSS_COUNTRY", label: "Cross country" },
] as const;

export default async function ParaglidingListPage({
  searchParams,
}: {
  searchParams: Promise<{ flightType?: string }>;
}) {
  const { flightType } = await searchParams;
  const { items } = await packageService.listPublic({
    page: 1,
    pageSize: 50,
    ...(flightType ? { flightType: flightType as "TANDEM" | "SOLO" | "CROSS_COUNTRY" } : {}),
  });
  const ratings = await reviewService.getRatingSummaries(
    "PARAGLIDING",
    items.map((pkg) => pkg.id),
  );

  return (
    <>
      <ModuleHero
        image="https://images.unsplash.com/photo-1722253991955-7359db2e7e5e?q=80&w=1920&h=1080&auto=format&fit=crop"
        imageAlt="A paraglider flying over misty Himalayan peaks"
        index="01"
        eyebrow="Fly · Bir Billing"
        title="Tandem Paragliding in Bir Billing"
        subtitle="Fly over the Bir Billing valley with a certified pilot — from a 15-minute joy ride to a full cross-country flight. Pick a package and an available slot."
        highlights={["8,000 ft launch to landing", "15 min to full-day flights", "BPA-certified pilots"]}
        extra={
          <Suspense fallback={null}>
            <FlyingConditions />
          </Suspense>
        }
      />

      <Container className="py-14 md:py-20">
        <CatalogueBar count={items.length} noun="flight">
          <FilterTabs
            label="Flight type"
            items={FLIGHT_TYPES.map((type) => ({
              href: type.value ? `?flightType=${type.value}` : "?",
              label: type.label,
              active: (flightType ?? undefined) === type.value,
            }))}
          />
        </CatalogueBar>

        {items.length === 0 ? (
          <p className="py-16 text-muted">No packages are available right now.</p>
        ) : (
          <div className="mt-10">
            <ListingGrid>
              {items.map((pkg) => (
                <ListingCard
                  key={pkg.id}
                  headingLevel="h2"
                  href={`/paragliding/${pkg.slug}`}
                  image={pkg.media[0]?.url ?? stockPhoto("paragliding", pkg.title)}
                  title={pkg.title}
                  description={pkg.shortDescription ?? pkg.description}
                  tag={pkg.flightType.replace("_", " ")}
                  meta={`${pkg.durationMinutes} min flight`}
                  price={formatINR(pkg.price.toString())}
                  rating={ratings.get(pkg.id)}
                />
              ))}
            </ListingGrid>
          </div>
        )}
      </Container>

      <ModuleMediaSection
        tags={["flight"]}
        title={
          <>
            From the launch <span className="text-brand">to the landing.</span>
          </>
        }
        description="Takeoffs at Billing, the glide over the valley and the touchdown in Bir — tap any clip to play with sound."
      />

      <ModuleInfo
        heading="Tandem paragliding in Bir Billing"
        faqCategory="PARAGLIDING"
        paragraphs={[
          "Bir Billing is the best-known paragliding site in India — a long, forgiving ridge with takeoff at Billing (~2,400 m) and a landing field beside Bir village about 1,000 m below. It hosted the country's first Paragliding World Cup in 2015 and flies 200+ days a year outside the monsoon.",
          "A tandem flight needs no training. After a short briefing you are clipped to the front of a two-person harness, run a few steps down the slope with a licensed pilot behind you, and then you are flying. A standard flight is 15–30 minutes; cross-country and 'high' flights run an hour or more.",
          "Every package below shows its real duration, price, and any age or weight limits, plus live slot availability. Pick one, choose an open slot, and pay — your seat is held straight away. If it is your first time, the Bir Billing guide covers the season, what to wear, and how to reach Bir.",
        ]}
      />
    </>
  );
}
