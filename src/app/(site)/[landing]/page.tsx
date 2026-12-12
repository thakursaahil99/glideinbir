import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FlyingConditions } from "@/components/site/flying-conditions";
import { ModuleHero } from "@/components/site/module-hero";
import { FaqBlock } from "@/components/site/faq-block";
import { ListingCard, ListingGrid } from "@/components/site/listing-card";
import { JsonLd, breadcrumbJsonLd } from "@/components/site/json-ld";
import { LANDING_PAGES, getLandingPage, type LandingListing } from "@/content/landing-pages";
import { packageService } from "@/server/modules/paragliding/service";
import { courseService } from "@/server/modules/school/service";
import { itemService } from "@/server/modules/adventure/service";
import { routeService } from "@/server/modules/travel/service";
import { formatINR } from "@/lib/format";
import { stockPhoto } from "@/lib/stock-photos";
import { SITE_URL, pageOpenGraph } from "@/lib/seo";

// Only the slugs in LANDING_PAGES exist; anything else at the top level 404s.
export const dynamicParams = false;
// Prices on these pages come from the catalogue: refresh them hourly.
export const revalidate = 3600;

export function generateStaticParams() {
  return LANDING_PAGES.map((p) => ({ landing: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ landing: string }>;
}): Promise<Metadata> {
  const { landing } = await params;
  const page = getLandingPage(landing);
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/${page.slug}` },
    openGraph: pageOpenGraph({
      title: page.metaTitle,
      description: page.metaDescription,
      path: `/${page.slug}`,
      image: page.heroImage,
    }),
  };
}

const LISTING_TITLES: Record<LandingListing, string> = {
  flights: "Tandem flights",
  courses: "Paragliding courses",
  adventures: "Activities, treks and stays",
  routes: "Getting to Bir",
};

const LISTING_LINKS: Record<LandingListing, { href: string; label: string }> = {
  flights: { href: "/paragliding", label: "All flights" },
  courses: { href: "/courses", label: "All courses" },
  adventures: { href: "/adventure", label: "All activities" },
  routes: { href: "/travel", label: "All buses and taxis" },
};

async function loadCatalogue(needed: Set<LandingListing>) {
  const page = { page: 1, pageSize: 50 };
  const [flights, courses, adventures, routes] = await Promise.all([
    needed.has("flights") ? packageService.listPublic(page) : null,
    needed.has("courses") ? courseService.listPublic(page) : null,
    needed.has("adventures") ? itemService.listPublic(page) : null,
    needed.has("routes") ? routeService.listPublic(page) : null,
  ]);
  return {
    flights: flights?.items ?? [],
    courses: courses?.items ?? [],
    adventures: adventures?.items ?? [],
    routes: routes?.items ?? [],
  };
}

export default async function LandingPageView({ params }: { params: Promise<{ landing: string }> }) {
  const { landing } = await params;
  const page = getLandingPage(landing);
  if (!page) notFound();

  const needed = new Set<LandingListing>(page.listings);
  if (page.priceTable) {
    needed.add("flights");
    needed.add("courses");
  }
  const catalogue = await loadCatalogue(needed);
  const flightsByPrice = [...catalogue.flights].sort((a, b) => Number(a.price) - Number(b.price));
  const coursesByFee = [...catalogue.courses].sort((a, b) => Number(a.fee) - Number(b.fee));

  const cards: Record<LandingListing, React.ReactNode[]> = {
    flights: flightsByPrice.map((pkg) => (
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
    )),
    courses: coursesByFee.map((course) => (
      <ListingCard
        key={course.id}
        href={`/courses/${course.slug}`}
        image={course.media[0]?.url ?? stockPhoto("course", course.title)}
        title={course.title}
        description={course.description}
        tag={course.level.replace("_", " ")}
        meta={`${course.durationDays} days`}
        price={formatINR(course.fee.toString())}
      />
    )),
    adventures: catalogue.adventures
      .filter((item) => !page.adventureCategories || page.adventureCategories.includes(item.category.slug))
      .map((item) => (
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
    )),
    routes: catalogue.routes.map((route) => (
      <ListingCard
        key={route.id}
        href={`/travel/${route.slug}`}
        image={route.media[0]?.url ?? stockPhoto("travel", route.title)}
        title={route.title}
        description={route.description}
        tag={route.vehicleType}
        meta={route.durationLabel}
        price={formatINR(route.price.toString())}
      />
    )),
  };

  const others = LANDING_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <div lang={page.lang}>
      <ModuleHero
        image={page.heroImage}
        imageAlt={page.heroAlt}
        eyebrow={page.eyebrow}
        title={page.h1}
        subtitle={page.subtitle}
        highlights={page.highlights}
        extra={
          page.liveWeather ? (
            <Suspense fallback={null}>
              <FlyingConditions />
            </Suspense>
          ) : undefined
        }
      />

      <Container className="max-w-[880px] pt-8 pb-4 md:pt-10">
        <Breadcrumbs items={[{ label: page.label }]} />
        <div className="space-y-5 text-lg leading-relaxed text-ink/80">
          {page.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Container>

      {page.priceTable && (flightsByPrice.length > 0 || coursesByFee.length > 0) && (
        <Container className="max-w-[880px] py-10">
          <h2 className="text-3xl font-semibold tracking-tight">Price list</h2>
          <div className="mt-6 overflow-x-auto border-t border-ink/20">
            <table className="w-full text-left">
              <caption className="sr-only">Current Glideinbir prices</caption>
              <thead>
                <tr className="mono-label border-b border-ink/15 text-muted">
                  <th scope="col" className="py-3 pr-4 font-normal">Flight or course</th>
                  <th scope="col" className="py-3 pr-4 font-normal">Duration</th>
                  <th scope="col" className="py-3 text-right font-normal">Price</th>
                </tr>
              </thead>
              <tbody>
                {flightsByPrice.map((pkg) => (
                  <tr key={pkg.id} className="border-b border-ink/15">
                    <td className="py-4 pr-4">
                      <Link href={`/paragliding/${pkg.slug}`} className="font-semibold hover:text-brand">
                        {pkg.title}
                      </Link>
                    </td>
                    <td className="py-4 pr-4 text-muted">{pkg.durationMinutes} min in the air</td>
                    <td className="py-4 text-right font-semibold tabular-nums">{formatINR(pkg.price.toString())}</td>
                  </tr>
                ))}
                {coursesByFee.map((course) => (
                  <tr key={course.id} className="border-b border-ink/15">
                    <td className="py-4 pr-4">
                      <Link href={`/courses/${course.slug}`} className="font-semibold hover:text-brand">
                        {course.title}
                      </Link>
                    </td>
                    <td className="py-4 pr-4 text-muted">{course.durationDays} days</td>
                    <td className="py-4 text-right font-semibold tabular-nums">{formatINR(course.fee.toString())}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      )}

      {page.listings.map((kind) =>
        cards[kind].length === 0 ? null : (
          <Container key={kind} className="py-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-semibold tracking-tight">{LISTING_TITLES[kind]}</h2>
              <Link
                href={LISTING_LINKS[kind].href}
                className="inline-flex items-center gap-1.5 font-semibold text-brand-dark hover:text-brand"
              >
                {LISTING_LINKS[kind].label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-8">
              <ListingGrid>{cards[kind]}</ListingGrid>
            </div>
          </Container>
        ),
      )}

      <Container className="max-w-[880px] py-10">
        <div className="space-y-12">
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-3xl font-semibold tracking-tight">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-ink/80">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-5 space-y-3 text-lg leading-relaxed text-ink/80">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 bg-brand" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <LinkButton href="/paragliding">Book a flight</LinkButton>
          <LinkButton href="/bir-billing" variant="secondary">
            Read the Bir Billing guide
          </LinkButton>
        </div>

        <FaqBlock items={page.faqs} className="mt-16" />

        <nav aria-label="More Bir Billing guides" className="mt-16 border-t border-ink/20 pt-8">
          <h2 className="mono-label text-muted">More guides</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="font-semibold hover:text-brand">
                  {p.h1}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <JsonLd
        data={breadcrumbJsonLd(SITE_URL, [
          { name: "Home", path: "" },
          { name: page.label, path: `/${page.slug}` },
        ])}
      />
    </div>
  );
}
