import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { stockPhoto } from "@/lib/stock-photos";
import { Container } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/effects/scroll-reveal";
import { HOW_IT_WORKS, BIR_BILLING_FACTS } from "@/content/bir-billing";
import { SEED_POSTS } from "@/content/blog";
import { SectionHeader } from "./section-header";
import { ListingCard, ListingGrid } from "./listing-card";
import { WingMark } from "./brand";

// ---------------------------------------------------------------------------
// Hero pieces
// ---------------------------------------------------------------------------

const RAIL_TICKS = ["2,400", "2,200", "2,000", "1,800", "1,600", "1,400"];

/** Vertical altimeter from the Billing takeoff down to the Bir landing field,
 *  with a glider drifting down it. Desktop only. */
export function AltitudeRail() {
  const last = RAIL_TICKS.length - 1;
  return (
    <div aria-hidden className="relative h-[320px] w-[230px] font-mono text-[11px] text-white/60">
      <span className="absolute -top-8 left-0 w-14 text-right tracking-[0.16em] text-white/40">ALT·M</span>
      <span className="absolute bottom-0 left-[68px] top-0 w-px bg-gradient-to-b from-brand via-white/35 to-white/35" />
      {RAIL_TICKS.map((t, i) => (
        <div
          key={t}
          className="absolute left-0 flex w-full -translate-y-1/2 items-center"
          style={{ top: `${(i / last) * 100}%` }}
        >
          <span className="w-14 text-right tabular-nums">{t}</span>
          <span className="ml-2 h-px w-[10px] bg-white/60" />
          {i === 0 && <span className="ml-3 uppercase tracking-[0.14em] text-white">Billing · takeoff</span>}
          {i === last && <span className="ml-3 uppercase tracking-[0.14em] text-white">Bir · landing</span>}
        </div>
      ))}
      {/* minor ticks */}
      {Array.from({ length: last * 2 }, (_, i) => i)
        .filter((i) => i % 2 === 1)
        .map((i) => (
          <span
            key={i}
            className="absolute left-[66px] h-px w-[5px] bg-white/30"
            style={{ top: `${(i / (last * 2)) * 100}%` }}
          />
        ))}
      <span className="glide-marker absolute left-[68px] -translate-x-1/2 -translate-y-1/2 text-white">
        <WingMark className="h-7 w-7 drop-shadow-[0_2px_8px_rgb(0_0_0/0.5)]" />
      </span>
    </div>
  );
}

const HERO_MODULES = [
  { href: "/paragliding", label: "Fly", note: "Tandem flights" },
  { href: "/courses", label: "Learn", note: "P1 – P4 courses" },
  { href: "/hotels", label: "Stay", note: "By the landing field" },
  { href: "/adventure", label: "Explore", note: "Camps & treks" },
  { href: "/travel", label: "Arrive", note: "Volvo & taxis" },
];

/** The five things you can book, as a strip along the bottom of the hero. */
export function HeroModuleStrip() {
  return (
    <nav aria-label="What you can book" className="relative border-t border-white/15 bg-black/30 backdrop-blur-md">
      <Container className="no-scrollbar flex overflow-x-auto">
        {HERO_MODULES.map((m, i) => (
          <Link
            key={m.href}
            href={m.href}
            className="group min-w-[44%] flex-1 border-l border-white/10 px-4 py-5 first:border-l-0 first:pl-0 sm:min-w-0 md:px-6"
          >
            <span className="mono-label text-white/45">0{i + 1}</span>
            <span className="mt-2 flex items-center justify-between text-xl font-semibold tracking-tight text-white">
              {m.label}
              <ArrowUpRight className="h-4 w-4 -translate-x-1 text-brand opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
            </span>
            <span className="mt-0.5 block text-sm text-white/55">{m.note}</span>
          </Link>
        ))}
      </Container>
    </nav>
  );
}

// ---------------------------------------------------------------------------
// Flight log — the numbers
// ---------------------------------------------------------------------------

const LOG = [
  { value: "10,000+", label: "Flights flown" },
  { value: "500+", label: "Pilots certified" },
  { value: "4.8/5", label: "Average rating" },
  { value: "200+", label: "Flyable days a year" },
];

export function FlightLog() {
  return (
    <section className="border-b border-border">
      <Container className="grid grid-cols-2 lg:grid-cols-4">
        {LOG.map((s, i) => (
          <div
            key={s.label}
            className={`py-10 md:py-14 ${i % 2 === 1 ? "border-l border-border pl-6 md:pl-10" : ""} ${
              i >= 2 ? "border-t border-border lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l lg:pl-10" : ""}`}
          >
            <p className="text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-none tabular-nums tracking-[-0.045em]">
              {s.value}
            </p>
            <p className="mono-label mt-3 text-muted">{s.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------
// How it works
// ---------------------------------------------------------------------------

export function HowItWorks() {
  return (
    <section className="border-y border-border bg-surface">
      <Container className="py-20 md:py-28">
        <ScrollReveal>
          <SectionHeader
            eyebrow="How it works"
            title={
              <>
                From booking to airborne <span className="text-brand">in three steps.</span>
              </>
            }
          />
        </ScrollReveal>
        <StaggerGroup className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8" staggerDelay={0.12}>
          {HOW_IT_WORKS.map((step, i) => (
            <StaggerItem key={step.title} className="relative border-t-2 border-ink pt-6">
              <span aria-hidden className="absolute -top-[5px] left-0 h-2 w-2 bg-brand" />
              <p className="font-mono text-sm text-brand">Step 0{i + 1}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Courses as a syllabus-like list
// ---------------------------------------------------------------------------

export function CourseList({
  courses,
}: {
  courses: { slug: string; title: string; level: string; durationDays: number; fee: string }[];
}) {
  return (
    <ul className="border-t border-ink/15">
      {courses.map((c) => (
        <li key={c.slug} className="border-b border-ink/15">
          <Link
            href={`/courses/${c.slug}`}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 transition-colors sm:grid-cols-[88px_1fr_auto_auto]"
          >
            <span className="mono-label text-brand">{c.level}</span>
            <span className="col-span-2 row-start-2 text-2xl font-semibold tracking-tight transition-colors group-hover:text-brand sm:col-span-1 sm:row-start-auto">
              {c.title}
            </span>
            <span className="mono-label hidden text-muted sm:block">{c.durationDays} days</span>
            <span className="row-start-1 flex items-center justify-end gap-4 sm:row-start-auto">
              <span className="text-lg font-semibold tabular-nums">{c.fee}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 transition-all group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// ---------------------------------------------------------------------------
// Travel as tickets
// ---------------------------------------------------------------------------

export function TravelTicket({
  href,
  mode,
  from,
  to,
  title,
  price,
  duration,
}: {
  href: string;
  mode: string;
  from: string;
  to: string;
  title: string;
  price: string;
  duration: string;
}) {
  return (
    <Link
      href={href}
      className="group relative flex h-full overflow-hidden rounded-xl border border-ink/10 bg-paper transition-shadow hover:shadow-[0_24px_50px_-30px_rgb(23_19_15/0.5)]"
    >
      <div className="min-w-0 flex-1 p-5 md:p-6">
        <p className="mono-label text-brand">{mode}</p>
        <div className="mt-4 space-y-3">
          <div>
            <p className="mono-label text-muted">From</p>
            <p className="truncate text-lg font-semibold tracking-tight">{from}</p>
          </div>
          <div>
            <p className="mono-label text-muted">To</p>
            <p className="truncate text-lg font-semibold tracking-tight">{to}</p>
          </div>
        </div>
        <p className="mt-4 line-clamp-1 text-sm text-muted">{title}</p>
      </div>
      <div className="relative flex w-32 shrink-0 flex-col justify-between border-l border-dashed border-ink/20 bg-surface/60 p-5">
        <span aria-hidden className="absolute -left-2 -top-2 h-4 w-4 rounded-full border border-ink/10 bg-canvas" />
        <span aria-hidden className="absolute -bottom-2 -left-2 h-4 w-4 rounded-full border border-ink/10 bg-canvas" />
        <div>
          <p className="mono-label text-muted">Fare</p>
          <p className="mt-1 text-xl font-semibold tabular-nums tracking-tight">{price}</p>
        </div>
        <div>
          <p className="mono-label text-muted">Time</p>
          <p className="mt-1 font-mono text-xs">{duration}</p>
        </div>
        <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 text-muted transition-colors group-hover:text-brand" />
      </div>
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Why us
// ---------------------------------------------------------------------------

const WHY_US = [
  {
    title: "One booking, everything",
    description: "Flights, courses and rooms in a single checkout — one payment, one confirmation.",
  },
  {
    title: "Certified pilots & instructors",
    description: "Every tandem flight and course is run by BPA-certified pilots with years of Bir Billing airtime.",
  },
  {
    title: "Real-time availability",
    description: "See real open slots, batches and rooms before you book — no double-bookings, no surprises.",
  },
  {
    title: "Book on WhatsApp",
    description: "Tap Pay now and your booking lands on our WhatsApp with every detail — talk to a real person in Bir.",
  },
  {
    title: "Flexible cancellation",
    description: "Plans change — cancel or reschedule from your account, no phone calls needed.",
  },
  {
    title: "Stay where you land",
    description: "Book a room minutes from the landing field, in the same checkout as your flight.",
  },
];

export function WhyGlideinbir() {
  return (
    <Container className="py-20 md:py-28">
      <ScrollReveal>
        <SectionHeader
          eyebrow="Why book with us"
          title={
            <>
              Run from Bir, <span className="text-brand">not from a call centre.</span>
            </>
          }
          description="We work with the pilots, instructors and hosts on the ground every day — and we only list people we'd fly with ourselves."
        />
      </ScrollReveal>
      <StaggerGroup className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.06}>
        {WHY_US.map((item, i) => (
          <StaggerItem key={item.title} className="border-t border-ink/15 pt-5">
            <p className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Container>
  );
}

// ---------------------------------------------------------------------------
// Bir Billing guide teaser + planning guides
// ---------------------------------------------------------------------------

// Homepage links to the pages people search for most — they also tell
// Google these pages matter.
const POPULAR_GUIDES = [
  { href: "/bir-billing-paragliding-price", label: "Paragliding price" },
  { href: "/best-paragliding-places-in-india", label: "Best paragliding places in India" },
  { href: "/paragliding-in-india-for-foreigners", label: "For international visitors" },
  { href: "/bir-billing-paragliding-hindi", label: "हिंदी में जानकारी" },
  { href: "/bir-billing-in-winter", label: "Bir Billing in winter" },
  { href: "/bir-billing-weather", label: "Bir Billing weather today" },
  { href: "/bir-billing-tour-package", label: "Tour package from Delhi" },
  { href: "/paragliding-course-in-india", label: "Paragliding course" },
  { href: "/camping-in-bir-billing", label: "Camping in Bir" },
  { href: "/things-to-do-in-bir", label: "Things to do" },
  { href: "/blog/how-to-reach-bir-billing", label: "How to reach Bir" },
  { href: "/blog/best-time-to-visit-bir-billing", label: "Best time to visit" },
];

export function BirBillingTeaser() {
  return (
    <section className="border-y border-border bg-surface">
      <Container className="grid gap-12 py-20 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <ScrollReveal>
          <SectionHeader
            eyebrow="First time here?"
            title={
              <>
                Everything about Bir Billing, <span className="text-brand">in one read.</span>
              </>
            }
            description="Season dates, who can fly, what to wear, and how to reach Bir from Delhi or Chandigarh."
          />
          <LinkButton href="/bir-billing" size="lg" className="mt-8">
            Read the Bir Billing guide <ArrowRight className="h-4 w-4" />
          </LinkButton>
          <nav aria-label="Popular Bir Billing guides" className="mt-8">
            <p className="mono-label text-muted">Popular guides</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {POPULAR_GUIDES.map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className="inline-block rounded-md border border-ink/15 bg-paper px-3 py-1.5 text-sm text-ink/80 transition-colors hover:border-brand hover:text-brand"
                  >
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </ScrollReveal>
        <div className="grid grid-cols-2 border-l border-t border-ink/15">
          {BIR_BILLING_FACTS.slice(0, 4).map((f) => (
            <Link
              key={f.label}
              href="/bir-billing"
              className="group border-b border-r border-ink/15 p-6 transition-colors hover:bg-paper md:p-8"
            >
              <p className="text-3xl font-semibold tabular-nums tracking-[-0.04em] transition-colors group-hover:text-brand md:text-4xl">
                {f.value}
              </p>
              <p className="mono-label mt-3 text-muted">{f.label}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function PlanningGuides() {
  const posts = SEED_POSTS.slice(0, 3);
  return (
    <Container className="py-20 md:py-28">
      <ScrollReveal>
        <SectionHeader
          eyebrow="Plan the trip"
          title="Guides worth reading first."
          action={{ href: "/blog", label: "All guides" }}
        />
      </ScrollReveal>
      <div className="mt-12">
        <ListingGrid>
          {posts.map((post, i) => (
            <ListingCard
              key={post.slug}
              href={`/blog/${post.slug}`}
              image={stockPhoto("blog", post.title)}
              title={post.title}
              description={post.excerpt}
              tag={`Guide 0${i + 1}`}
            />
          ))}
        </ListingGrid>
      </div>
    </Container>
  );
}

/** Large photo + copy split used for the featured stay. */
export function FeatureSplit({
  image,
  imageAlt,
  children,
}: {
  image: string;
  imageAlt: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid overflow-hidden rounded-xl border border-ink/10 bg-paper lg:grid-cols-[1.25fr_1fr]">
      <div className="relative min-h-[18rem] lg:min-h-[30rem]">
        <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center p-8 md:p-12">{children}</div>
    </div>
  );
}
