import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/card";
import { ModuleHero } from "@/components/site/module-hero";
import { SectionHeader } from "@/components/site/section-header";
import { FaqBlock } from "@/components/site/faq-block";
import { JsonLd, breadcrumbJsonLd } from "@/components/site/json-ld";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/effects/scroll-reveal";
import {
  BIR_BILLING_FACTS,
  SEASONS,
  WHY_BIR_BILLING,
  GETTING_THERE,
  WHAT_TO_BRING,
  SEED_FAQS,
} from "@/content/bir-billing";

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  title: "Bir Billing Paragliding Guide: Season, Safety & Getting There",
  description:
    "Plan a paragliding trip to Bir Billing: best season, who can fly, what to wear, how to reach from Delhi or Chandigarh, safety and what a tandem is like.",
  alternates: { canonical: "/bir-billing" },
};

const guideFaqs = SEED_FAQS.filter((f) => f.category === "GENERAL" || f.category === "PARAGLIDING").map(
  (f) => ({ question: f.question, answer: f.answer }),
);

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Bir Billing Paragliding — The Complete Guide",
  about: "Paragliding in Bir Billing, Himachal Pradesh",
  image: [`${siteUrl}/stock/hero-bir.webp`],
  author: { "@type": "Organization", name: "Glideinbir", url: siteUrl },
  publisher: {
    "@type": "Organization",
    name: "Glideinbir",
    logo: { "@type": "ImageObject", url: `${siteUrl}/icon.svg` },
  },
  mainEntityOfPage: `${siteUrl}/bir-billing`,
};

export default function BirBillingGuidePage() {
  return (
    <>
      <ModuleHero
        image="/stock/hero-bir.webp"
        imageAlt="A paraglider high above the green Bir Billing valley"
        eyebrow="Field guide · Bir Billing"
        title="The Bir Billing paragliding guide"
        subtitle="India's home of paragliding — a stable ridge, a 1,000-metre drop and 200+ flyable days a year. Here is everything you need to plan the trip."
        highlights={["World Cup site (2015)", "Season: mid-Sep to Jun", "No experience needed"]}
      />

      {/* Facts */}
      <section className="border-b border-border">
        <Container className="grid grid-cols-2 md:grid-cols-5">
          {BIR_BILLING_FACTS.map((f, i) => (
            <div
              key={f.label}
              className={`py-10 pr-4 ${i % 2 === 1 ? "border-l border-border pl-5 md:pl-6" : ""} ${
                i >= 2 ? "border-t border-border md:border-t-0" : ""
              } ${i === 2 || i === 4 ? "md:border-l md:pl-6" : ""}`}
            >
              <div className="text-3xl font-semibold tabular-nums tracking-[-0.04em] md:text-4xl">{f.value}</div>
              <div className="mono-label mt-3 text-ink/80">{f.label}</div>
              {f.note && <div className="mt-2 text-sm text-muted">{f.note}</div>}
            </div>
          ))}
        </Container>
      </section>

      {/* Why */}
      <Container className="py-20 md:py-28">
        <ScrollReveal>
          <SectionHeader
            index="01"
            eyebrow="Why here"
            title={
              <>
                What makes Bir Billing <span className="text-brand">special.</span>
              </>
            }
          />
        </ScrollReveal>
        <StaggerGroup className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {WHY_BIR_BILLING.map((item) => (
            <StaggerItem key={item.title} className="border-t-2 border-ink pt-5">
              <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>

      {/* Season */}
      <section className="border-y border-border bg-surface">
        <Container className="py-20 md:py-28">
          <ScrollReveal>
            <SectionHeader
              index="02"
              eyebrow="When to come"
              title="The flying season, month by month."
              description="Bir Billing closes for the monsoon. Outside it, flying is possible most days — this is the pattern, not a promise for any single day."
            />
          </ScrollReveal>
          <div className="mt-12 border-t border-ink/20">
            {SEASONS.map((s) => {
              const closed = s.label.toLowerCase().includes("closed");
              return (
                <div
                  key={s.window}
                  className="grid gap-2 border-b border-ink/15 py-6 sm:grid-cols-[12rem_9rem_1fr] sm:items-baseline sm:gap-6"
                >
                  <div className="text-xl font-semibold tracking-tight">{s.window}</div>
                  <div>
                    <span
                      className={`mono-label inline-flex items-center gap-2 ${closed ? "text-muted" : "text-brand-dark"}`}
                    >
                      <span aria-hidden className={`h-1.5 w-1.5 ${closed ? "bg-muted" : "bg-brand"}`} />
                      {s.label}
                    </span>
                  </div>
                  <div className="leading-relaxed text-muted">{s.detail}</div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Who can fly / what to bring */}
      <Container className="grid gap-16 py-20 md:grid-cols-2 md:py-28 lg:gap-24">
        <ScrollReveal>
          <SectionHeader index="03" eyebrow="Before you book" title="Who can fly." />
          <div className="mt-8 space-y-4 leading-relaxed text-ink/75">
            <p>
              A <strong className="font-semibold text-ink">tandem flight needs no experience or training</strong>. You
              are harnessed in next to a licensed pilot who runs, flies and lands the wing.
            </p>
            <p>
              Age and weight limits <strong className="font-semibold text-ink">vary by operator and package</strong>{" "}
              and are listed on each package page. As a rough guide, most accept passengers from about{" "}
              <strong className="font-semibold text-ink">12 years</strong> and between roughly{" "}
              <strong className="font-semibold text-ink">30 and 90 kg</strong>. Tell the operator in advance about a
              recent injury, heart condition, or pregnancy.
            </p>
            <p>Flights only run when the pilot judges the weather safe — a rescheduled slot is the system working.</p>
          </div>
          <LinkButton href="/paragliding" className="mt-8">
            See flight packages <ArrowRight className="h-4 w-4" />
          </LinkButton>
        </ScrollReveal>

        <ScrollReveal>
          <SectionHeader index="04" eyebrow="Packing" title="What to wear and bring." />
          <ul className="mt-8 border-t border-ink/15">
            {WHAT_TO_BRING.map((item, i) => (
              <li key={item} className="grid grid-cols-[2.5rem_1fr] border-b border-ink/15 py-3.5">
                <span className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-ink/80">{item}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </Container>

      {/* Getting there */}
      <section className="border-y border-border bg-surface">
        <Container className="relative py-20 md:py-28">
          <ScrollReveal>
            <SectionHeader
              index="05"
              eyebrow="Getting to Bir"
              title="How to reach Bir Billing."
              description="Almost everyone stays in Bir village, near the landing field. Billing, the takeoff, is a 40-minute drive above it."
            />
          </ScrollReveal>
          <div className="mt-12 border-t border-ink/20">
            {GETTING_THERE.map((r) => (
              <div
                key={r.from}
                className="grid gap-2 border-b border-ink/15 py-6 sm:grid-cols-[14rem_1fr_14rem] sm:items-baseline sm:gap-6"
              >
                <div className="text-xl font-semibold tracking-tight">{r.from}</div>
                <div className="leading-relaxed text-muted">{r.how}</div>
                <div className="font-mono text-sm text-brand-dark sm:text-right">{r.time}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-muted">
            Booking the bus or a taxi through us puts it in the same checkout as your flight —{" "}
            <Link href="/travel" className="font-medium text-ink underline underline-offset-4 hover:text-brand">
              see travel options
            </Link>
            .
          </p>
        </Container>
      </section>

      {/* What a flight is like */}
      <Container className="py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <ScrollReveal>
            <SectionHeader index="06" eyebrow="On the day" title="What a tandem flight is actually like." />
          </ScrollReveal>
          <ScrollReveal>
            <div className="space-y-5 text-[17px] leading-relaxed text-ink/80">
              <p>
                You are driven up to Billing at ~2,400 m. The pilot lays out the wing, clips you into the front of the
                harness and checks the lines. When a clean cycle of wind comes through, you both run a few steps down
                the slope — and then the ground drops away.
              </p>
              <p>
                For the next 15–30 minutes you sit back in the harness and watch the Dhauladhar range on one side and
                the valley unrolling on the other. If the air is buoyant the pilot may catch a thermal and spiral up;
                ask beforehand for a gentle flight if you would rather not. The landing in Bir is a short, standing jog
                onto a flat field.
              </p>
              <p>Add a GoPro to your package if you want the video — the pilot films on a wing-side pole.</p>
            </div>
          </ScrollReveal>
        </div>
      </Container>

      {/* FAQ */}
      <section className="border-t border-border bg-surface">
        <Container className="max-w-[880px] py-20 md:py-24">
          <FaqBlock items={guideFaqs} title="Bir Billing paragliding — FAQ" />
        </Container>
      </section>

      <JsonLd data={[articleJsonLd, breadcrumbJsonLd(siteUrl, [
        { name: "Home", path: "/" },
        { name: "Bir Billing guide", path: "/bir-billing" },
      ])]} />
    </>
  );
}
