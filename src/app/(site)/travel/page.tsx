import type { Metadata } from "next";
import { routeService } from "@/server/modules/travel/service";
import { Container } from "@/components/ui/card";
import { formatINR } from "@/lib/format";
import { ModuleHero } from "@/components/site/module-hero";
import { ModuleInfo } from "@/components/site/module-info";
import { ModuleMediaSection } from "@/components/site/module-media-section";
import { ListingCard, ListingGrid } from "@/components/site/listing-card";
import { stockPhoto } from "@/lib/stock-photos";
import { CatalogueBar, FilterTabs } from "@/components/site/filter-tabs";

export const metadata: Metadata = {
  title: "Travel to Bir Billing — Volvo Bus & Taxi from Delhi",
  description:
    "Volvo AC sleeper buses and door-to-door taxis to and from Bir Billing, Himachal Pradesh — including Delhi to Bir Billing routes. Book transport alongside your flight, course, or stay.",
  alternates: { canonical: "/travel" },
};

const MODES = [
  { value: undefined, label: "All routes" },
  { value: "BUS", label: "Bus" },
  { value: "TAXI", label: "Taxi" },
] as const;

export default async function TravelListPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const { mode } = await searchParams;
  const { items } = await routeService.listPublic({
    page: 1,
    pageSize: 50,
    ...(mode ? { mode: mode as "BUS" | "TAXI" } : {}),
  });

  return (
    <>
      <ModuleHero
        image="https://images.unsplash.com/photo-1701666658058-6c5f60849c90?q=80&w=1920&h=1080&auto=format&fit=crop&crop=bottom"
        imageAlt="A winding road curving through a forested mountain valley"
        index="05"
        eyebrow="Getting there"
        title="Travel to Bir Billing"
        subtitle="Volvo AC sleeper buses and door-to-door taxis to and from Bir Billing — booked alongside your flight, course, or stay."
        highlights={["Volvo AC Sleeper & taxi", "Delhi ↔ Bir Billing", "Door-to-door transfers"]}
      />

      <Container className="py-14 md:py-20">
        <CatalogueBar count={items.length} noun="route">
          <FilterTabs
            label="Transport mode"
            items={MODES.map((m) => ({
              href: m.value ? `?mode=${m.value}` : "?",
              label: m.label,
              active: (mode ?? undefined) === m.value,
            }))}
          />
        </CatalogueBar>

        {items.length === 0 ? (
          <p className="py-16 text-muted">No routes are available right now.</p>
        ) : (
          <div className="mt-10">
            <ListingGrid>
              {items.map((route) => (
                <ListingCard
                  key={route.id}
                  headingLevel="h2"
                  href={`/travel/${route.slug}`}
                  image={route.media[0]?.url ?? stockPhoto("travel", route.title)}
                  title={route.title}
                  description={`${route.fromLocation} → ${route.toLocation}`}
                  tag={route.mode}
                  meta={route.durationLabel}
                  price={formatINR(route.price.toString())}
                />
              ))}
            </ListingGrid>
          </div>
        )}
      </Container>

      <ModuleMediaSection
        tags={["travel"]}
        title={
          <>
            The road <span className="text-brand">to the mountains.</span>
          </>
        }
        description="Volvo buses, taxis and the hill roads that bring you to Bir."
      />

      <ModuleInfo
        heading="Getting to Bir Billing"
        faqCategory="GENERAL"
        paragraphs={[
          "Bir has no airport or main railway station of its own. Most people take an overnight Volvo bus from Delhi to Baijnath or Bir (about 12–13 hours), or a taxi from Chandigarh (around 8 hours). The nearest airport is Gaggal / Kangra, roughly 70 km away; the nearest broad-gauge railhead is Pathankot, about 145 km.",
          "The narrow-gauge Kangra Valley toy train runs from Pathankot to Ahju and Baijnath, close to Bir — slow but scenic.",
          "Book a bus seat or a private taxi below and it goes in the same checkout as your flight and stay. Routes show the vehicle, pickup point, timing and price.",
        ]}
      />
    </>
  );
}
