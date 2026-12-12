import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { packageService } from "@/server/modules/paragliding/service";
import { courseService } from "@/server/modules/school/service";
import { hotelService } from "@/server/modules/hotel/service";
import { itemService } from "@/server/modules/adventure/service";
import { routeService } from "@/server/modules/travel/service";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/card";
import { formatINR } from "@/lib/format";
import { stockPhoto } from "@/lib/stock-photos";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { HeroParallax } from "@/components/effects/hero-parallax";
import { SectionHeader } from "@/components/site/section-header";
import { ListingCard, ListingGrid } from "@/components/site/listing-card";
import { HeroMedia } from "@/components/site/hero-media";
import { MomentsSection } from "@/components/site/moments-section";
import { VideoSection } from "@/components/site/video-section";
import { FlyingConditions } from "@/components/site/flying-conditions";
import {
  AltitudeRail,
  BirBillingTeaser,
  CourseList,
  FeatureSplit,
  FlightLog,
  HeroModuleStrip,
  HowItWorks,
  PlanningGuides,
  TravelTicket,
  WhyGlideinbir,
} from "@/components/site/home-sections";

export default async function HomePage() {
  const [flights, courses, hotels, adventures, routes] = await Promise.all([
    packageService.listPublic({ page: 1, pageSize: 3 }),
    courseService.listPublic({ page: 1, pageSize: 4 }),
    hotelService.listPublic({ page: 1, pageSize: 1 }),
    itemService.listPublic({ page: 1, pageSize: 3 }),
    routeService.listPublic({ page: 1, pageSize: 3 }),
  ]);

  const hotel = hotels.items[0];

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <HeroParallax
        className="flex min-h-[calc(100svh-4rem)] flex-col justify-end bg-night text-white"
        media={<HeroMedia alt="Paragliders above the forested ridge at Bir Billing" />}
        overlay={
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/10 to-transparent" />
          </>
        }
      >
        <Container className="grid gap-12 pb-14 pt-28 lg:grid-cols-[1fr_auto] lg:items-end lg:pb-20">
          <div>
            {/* Above the fold: rendered straight away (no reveal animation) so the
                headline paints immediately for visitors and for Core Web Vitals. */}
            <p className="mono-label flex flex-wrap items-center gap-x-3 gap-y-2 text-white/75">
              <span className="relative flex h-2 w-2">
                <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Now booking
              <span aria-hidden className="h-px w-6 bg-white/40" />
              Himachal Pradesh, India
              <span className="hidden text-white/45 sm:inline">32.05° N · 76.72° E</span>
            </p>
            <h1 className="mt-7">
              <span className="mono-label mb-4 block text-[0.8rem] text-white/90">Paragliding in Bir Billing</span>
              <span className="block text-[clamp(2.75rem,8vw,7.25rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
                Launch at Billing.
              </span>
              <span className="block text-[clamp(2.75rem,8vw,7.25rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-brand">
                Land in Bir.
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
              Tandem paragliding flights, P1–P4 paragliding courses, stays by the landing field, treks and the bus
              in — booked together at Bir Billing, India&apos;s home of paragliding.
            </p>
            <div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <LinkButton href="/paragliding" size="lg">
                  Book a tandem flight <ArrowRight className="h-4 w-4" />
                </LinkButton>
                <LinkButton href="/courses" variant="light" size="lg">
                  Learn to fly
                </LinkButton>
              </div>
            </div>
            <div className="mt-8">
              <Suspense fallback={null}>
                <FlyingConditions />
              </Suspense>
            </div>
          </div>
          <div className="hidden pb-4 lg:block">
            <AltitudeRail />
          </div>
        </Container>
        <HeroModuleStrip />
      </HeroParallax>

      <FlightLog />

      {/* ------------------------------------------------------------ 01 Fly */}
      {flights.items.length > 0 && (
        <Container className="py-20 md:py-28">
          <ScrollReveal>
            <SectionHeader
              index="01"
              eyebrow="Tandem paragliding"
              title={
                <>
                  Pick your flight. <span className="text-brand">We&apos;ll handle the wing.</span>
                </>
              }
              description="No training needed — a certified pilot flies, you take in the Dhauladhar."
              action={{ href: "/paragliding", label: "All flights" }}
            />
          </ScrollReveal>
          <div className="mt-12">
            <ListingGrid>
              {flights.items.map((pkg) => (
                <ListingCard
                  key={pkg.id}
                  href={`/paragliding/${pkg.slug}`}
                  image={pkg.media[0]?.url ?? stockPhoto("paragliding", pkg.title)}
                  title={pkg.title}
                  description={pkg.shortDescription ?? pkg.description}
                  tag={pkg.flightType.replace("_", " ")}
                  meta={`${pkg.durationMinutes} min flight`}
                  price={formatINR(pkg.price.toString())}
                />
              ))}
            </ListingGrid>
          </div>
        </Container>
      )}

      <HowItWorks />

      {/* ------------------------------------------------------------ 02 Learn */}
      {courses.items.length > 0 && (
        <Container className="py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <ScrollReveal>
              <SectionHeader
                index="02"
                eyebrow="Learn to fly"
                title={
                  <>
                    From first hop <span className="text-brand">to solo pilot.</span>
                  </>
                }
                description="Ground handling to cross-country — small batches with BPA-certified instructors on real Himalayan terrain."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href="/courses" variant="secondary">
                  All courses <ArrowRight className="h-4 w-4" />
                </LinkButton>
                <LinkButton href="/courses/instructors" variant="ghost">
                  Meet the instructors
                </LinkButton>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <CourseList
                courses={courses.items.map((c) => ({
                  slug: c.slug,
                  title: c.title,
                  level: c.level,
                  durationDays: c.durationDays,
                  fee: formatINR(c.fee.toString()),
                }))}
              />
            </ScrollReveal>
          </div>
        </Container>
      )}

      {/* ------------------------------------------------------------ 03 Stay */}
      {hotel && (
        <section className="border-y border-border bg-surface">
          <Container className="py-20 md:py-28">
            <ScrollReveal>
              <SectionHeader
                index="03"
                eyebrow="Where to stay"
                title={
                  <>
                    Wake up <span className="text-brand">below the launch.</span>
                  </>
                }
                action={{ href: "/hotels", label: "All stays" }}
              />
            </ScrollReveal>
            <ScrollReveal className="mt-12">
              <FeatureSplit image={hotel.media[0]?.url ?? stockPhoto("hotel", hotel.name)} imageAlt={hotel.name}>
                <p className="mono-label text-brand">{hotel.city}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.035em] md:text-4xl">{hotel.name}</h3>
                <p className="mt-4 line-clamp-4 leading-relaxed text-muted">{hotel.description}</p>
                {hotel.amenities.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                    {hotel.amenities.slice(0, 5).map(({ amenity }) => (
                      <li key={amenity.id} className="mono-label flex items-center gap-2 text-ink/75">
                        <span aria-hidden className="h-1.5 w-1.5 bg-brand" />
                        {amenity.name}
                      </li>
                    ))}
                  </ul>
                )}
                <LinkButton href={`/hotels/${hotel.slug}`} className="mt-8 self-start">
                  View rooms &amp; rates <ArrowRight className="h-4 w-4" />
                </LinkButton>
              </FeatureSplit>
            </ScrollReveal>
          </Container>
        </section>
      )}

      <MomentsSection />

      <VideoSection videoId={process.env.NEXT_PUBLIC_FLIGHT_VIDEO_ID} />

      {/* ------------------------------------------------------------ 04 Explore */}
      {adventures.items.length > 0 && (
        <Container className="py-20 md:py-28">
          <ScrollReveal>
            <SectionHeader
              index="04"
              eyebrow="Beyond the flight"
              title={
                <>
                  Camps, treks <span className="text-brand">&amp; the Dhauladhar.</span>
                </>
              }
              action={{ href: "/adventure", label: "All adventures" }}
            />
          </ScrollReveal>
          <div className="mt-12">
            <ListingGrid>
              {adventures.items.map((item) => (
                <ListingCard
                  key={item.id}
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
        </Container>
      )}

      {/* ------------------------------------------------------------ 05 Arrive */}
      {routes.items.length > 0 && (
        <section className="border-y border-border bg-surface">
          <Container className="py-20 md:py-28">
            <ScrollReveal>
              <SectionHeader
                index="05"
                eyebrow="Getting there"
                title={
                  <>
                    Your seat to Bir, <span className="text-brand">booked with the rest.</span>
                  </>
                }
                action={{ href: "/travel", label: "All routes" }}
              />
            </ScrollReveal>
            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {routes.items.map((route) => (
                <TravelTicket
                  key={route.id}
                  href={`/travel/${route.slug}`}
                  mode={route.mode}
                  from={route.fromLocation}
                  to={route.toLocation}
                  title={route.title}
                  price={formatINR(route.price.toString())}
                  duration={route.durationLabel}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      <WhyGlideinbir />

      <BirBillingTeaser />

      <PlanningGuides />
    </>
  );
}
