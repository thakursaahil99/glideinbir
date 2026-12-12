import type { Metadata } from "next";
import { itemService, categoryService } from "@/server/modules/adventure/service";
import { Container } from "@/components/ui/card";
import { formatINR } from "@/lib/format";
import { ModuleHero } from "@/components/site/module-hero";
import { ModuleInfo } from "@/components/site/module-info";
import { ModuleMediaSection } from "@/components/site/module-media-section";
import { ListingCard, ListingGrid } from "@/components/site/listing-card";
import { stockPhoto } from "@/lib/stock-photos";
import { CatalogueBar, FilterTabs } from "@/components/site/filter-tabs";

export const metadata: Metadata = {
  title: "Adventure in Bir Billing — Camping, Trekking & Cottages",
  description:
    "Camping, trekking, and cottage stays in Bir Billing, Himachal Pradesh — from a machaan tent for two to a 12-day expedition trek. Book adventures alongside your paragliding trip.",
  alternates: { canonical: "/adventure" },
};

export default async function AdventureListPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [{ items }, categories] = await Promise.all([
    itemService.listPublic({ page: 1, pageSize: 50, ...(category ? { categorySlug: category } : {}) }),
    categoryService.list(),
  ]);

  return (
    <>
      <ModuleHero
        image="https://images.unsplash.com/photo-1724405504642-39518cce855a?q=80&w=1920&h=1080&auto=format&fit=crop"
        imageAlt="Orange dome tents pitched below a snow-capped Himalayan peak"
        index="04"
        eyebrow="Beyond the flight"
        title="Adventure in Bir Billing"
        subtitle="Camping, trekking, cottages, and more — Bir Billing's adventures beyond the flight, from a machaan tent for two to a 12-day expedition trek."
        highlights={["Camping to cottages", "Half-day to 12-day treks", "Bir Billing & beyond"]}
      />

      <Container className="py-14 md:py-20">
        <CatalogueBar count={items.length} noun="adventure">
          <FilterTabs
            label="Adventure category"
            items={[
              { href: "?", label: "All", active: !category },
              ...categories.map((cat) => ({
                href: `?category=${cat.slug}`,
                label: cat.name,
                active: category === cat.slug,
              })),
            ]}
          />
        </CatalogueBar>

        {items.length === 0 ? (
          <p className="py-16 text-muted">No adventures are available right now.</p>
        ) : (
          <div className="mt-10">
            <ListingGrid>
              {items.map((item) => (
                <ListingCard
                  key={item.id}
                  headingLevel="h2"
                  href={`/adventure/${item.slug}`}
                  image={item.media[0]?.url ?? stockPhoto("adventure", item.title)}
                  title={item.title}
                  description={item.shortDescription ?? item.description}
                  tag={item.category.name}
                  meta={item.durationLabel}
                  price={formatINR(item.price.toString())}
                />
              ))}
            </ListingGrid>
          </div>
        )}
      </Container>

      <ModuleMediaSection
        tags={["adventure", "trekking", "camping"]}
        title={
          <>
            Trails, rivers <span className="text-brand">&amp; camp nights.</span>
          </>
        }
        description="Treks, biking, rafting and nights under the stars around the Dhauladhar range."
      />

      <ModuleInfo
        heading="Things to do around Bir Billing"
        faqCategory="GENERAL"
        paragraphs={[
          "A flight is 20 minutes — most people come for two or three days and fill the rest with the valley. Camping under the Dhauladhar, the walk up to Triund, waterfall and hot-spring treks, mountain biking, and the Tibetan monasteries and café colony in Bir are all within easy reach.",
          "The treks range from an easy half-day waterfall walk to multi-day routes to Rajgundha and the snow line. Guides and permits, where needed, are arranged for you.",
          "Add any of these to the same checkout as your flight and stay. Each activity page shows the duration, difficulty, what is included and available dates.",
        ]}
      />
    </>
  );
}
