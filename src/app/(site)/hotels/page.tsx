import type { Metadata } from "next";
import { hotelService } from "@/server/modules/hotel/service";
import { Container } from "@/components/ui/card";
import { ModuleHero } from "@/components/site/module-hero";
import { ModuleInfo } from "@/components/site/module-info";
import { ModuleMediaSection } from "@/components/site/module-media-section";
import { ListingCard, ListingGrid } from "@/components/site/listing-card";
import { stockPhoto } from "@/lib/stock-photos";
import { CatalogueBar } from "@/components/site/filter-tabs";
import { reviewService } from "@/server/modules/review/service";

export const metadata: Metadata = {
  title: "Hotels in Bir Billing — Stay Near the Landing Site",
  description:
    "Comfortable hotels and stays in Bir Billing, Himachal Pradesh — from budget bunks to deluxe rooms, minutes from the paragliding landing site. Book alongside your flight or course.",
  alternates: { canonical: "/hotels" },
};

export default async function HotelsListPage() {
  const { items } = await hotelService.listPublic({ page: 1, pageSize: 50 });
  const ratings = await reviewService.getRatingSummaries(
    "HOTEL",
    items.map((hotel) => hotel.id),
  );

  return (
    <>
      <ModuleHero
        image="https://images.unsplash.com/photo-1746549859840-808544238d42?q=80&w=1920&h=1080&auto=format&fit=crop"
        imageAlt="A cosy, warmly-lit hotel room"
        index="03"
        eyebrow="Where to stay"
        title="Hotels in Bir Billing"
        subtitle="Comfortable stays near the takeoff site — from budget bunks to deluxe rooms, bookable alongside your flight or course in the same checkout."
        highlights={["Steps from the landing site", "Bunk to deluxe rooms", "Flexible cancellation"]}
      />

      <Container className="py-14 md:py-20">
        <CatalogueBar count={items.length} noun="stay" />

        {items.length === 0 ? (
          <p className="py-16 text-muted">No hotels are available right now.</p>
        ) : (
          <div className="mt-10">
            <ListingGrid>
              {items.map((hotel) => (
                <ListingCard
                  key={hotel.id}
                  headingLevel="h2"
                  href={`/hotels/${hotel.slug}`}
                  image={hotel.media[0]?.url ?? stockPhoto("hotel", hotel.name)}
                  title={hotel.name}
                  description={hotel.description}
                  tag={hotel.city}
                  meta="Rooms & rates"
                  rating={ratings.get(hotel.id)}
                />
              ))}
            </ListingGrid>
          </div>
        )}
      </Container>

      <ModuleMediaSection
        tags={["hotel", "camping"]}
        title={
          <>
            Cottages, camps <span className="text-brand">&amp; mountain views.</span>
          </>
        }
        description="Wooden cottages, cosy rooms, campfires and the villages around Bir."
      />

      <ModuleInfo
        heading="Where to stay in Bir Billing"
        faqCategory="HOTEL"
        paragraphs={[
          "Almost everyone stays in Bir village, near the landing field, the cafés and the Tibetan monasteries — not up at Billing, which is just the takeoff and a 40-minute drive above. From Bir you can walk to the landing site and watch the wings come in over breakfast.",
          "Options run from cheap hostel bunks and camping through to wooden cottages and deluxe rooms. In the October and May peaks the good places fill early, so book ahead.",
          "Every stay listed here can go in the same checkout as your flight, course or trek — one payment, one confirmation. Each hotel page shows its exact location, rooms, rates and check-in times.",
        ]}
      />
    </>
  );
}
