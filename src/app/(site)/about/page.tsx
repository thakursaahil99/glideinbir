import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { ModuleHero } from "@/components/site/module-hero";
import { SectionHeader } from "@/components/site/section-header";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/effects/scroll-reveal";

export const metadata: Metadata = {
  title: "About Glideinbir — Bir Billing Paragliding Platform",
  description:
    "Glideinbir is a Bir Billing-based platform for booking paragliding flights, courses, hotels, adventures, and travel in Himachal Pradesh — built and run by people who work out of Bir.",
  alternates: { canonical: "/about" },
};

const STATS = [
  { value: "5", label: "Trip essentials, one checkout" },
  { value: "10,000+", label: "Flights flown" },
  { value: "500+", label: "Pilots certified" },
  { value: "4.8/5", label: "Average rating" },
];

const VALUES = [
  {
    title: "Local, hands-on",
    description: "Built and run out of Bir Billing itself, working directly with the pilots, instructors, and hosts on the ground — not a booking aggregator sitting elsewhere.",
  },
  {
    title: "Safety first",
    description: "Every flight and course on the platform runs through BPA-certified pilots and instructors. We don't list operators we wouldn't fly with ourselves.",
  },
  {
    title: "Transparent pricing",
    description: "The price you see is the price you pay — no surprise add-ons at checkout, no separate calls to \"confirm the real rate.\"",
  },
  {
    title: "One booking, everything",
    description: "Flights, courses, hotel rooms, adventures, and travel — all in a single checkout, so planning a Bir Billing trip doesn't mean juggling five different operators.",
  },
];

export default function AboutPage() {
  return (
    <>
      <ModuleHero
        image="https://images.unsplash.com/photo-1687693656699-44f0e8f2afbc?q=80&w=1920&h=1080&auto=format&fit=crop"
        imageAlt="Visitors relaxing at the Bir Billing paragliding landing site as a paraglider descends"
        eyebrow="Our story"
        title="About Glideinbir"
        subtitle="A single home for everything a Bir Billing trip needs — flights, courses, stays, adventures, and travel — built by people who actually work out of Bir."
      />

      <Container className="py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <ScrollReveal>
            <SectionHeader eyebrow="Why we built this" title="One trip shouldn't need six phone numbers." />
            <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-ink/80">
              <p>
                Bir Billing is one of the best paragliding sites in the world, but booking a trip here has always
                meant juggling half a dozen separate contacts — a pilot for the flight, an instructor for a course, a
                guesthouse for the stay, someone else again for camping or a trek, and a bus or taxi operator on top
                of all of it.
              </p>
              <p>
                Glideinbir was founded by <strong className="font-semibold text-ink">Sahil Thakur</strong> to fix
                that: one platform where you can see real availability, real pricing, and book everything —
                paragliding, courses, hotels, adventures like camping and trekking, and Volvo bus or taxi transport —
                in a single checkout.
              </p>
              <p>
                We&apos;re still growing, one piece at a time, but the goal hasn&apos;t changed: make planning a Bir
                Billing trip as simple as it should be.
              </p>
            </div>
            <LinkButton href="/contact" size="lg" className="mt-10">
              Get in touch <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </ScrollReveal>

          <div className="grid grid-cols-2 self-start border-l border-t border-ink/15">
            {STATS.map((stat) => (
              <div key={stat.label} className="border-b border-r border-ink/15 p-6 md:p-8">
                <div className="text-4xl font-semibold tabular-nums tracking-[-0.04em]">{stat.value}</div>
                <div className="mono-label mt-3 text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <section className="border-y border-border bg-surface">
        <Container className="py-20 md:py-28">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Our principles"
              title={
                <>
                  What we <span className="text-brand">stand for.</span>
                </>
              }
            />
          </ScrollReveal>
          <StaggerGroup className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {VALUES.map((value, i) => (
              <StaggerItem key={value.title} className="border-t border-ink/15 pt-5">
                <p className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{value.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{value.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>
    </>
  );
}
