import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/card";
import { ModuleHero } from "@/components/site/module-hero";
import { ContactForm } from "@/components/site/contact-form";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { SectionHeader } from "@/components/site/section-header";

export const metadata: Metadata = {
  title: "Contact Glideinbir — Bir Billing, Himachal Pradesh",
  description:
    "Questions about a paragliding flight, course, stay, adventure, or travel booking in Bir Billing? Call, WhatsApp, or message Glideinbir — we're based in Bir, Himachal Pradesh.",
  alternates: { canonical: "/contact" },
};

const CONTACT_INFO = [
  {
    icon: Phone,
    title: "Call or WhatsApp",
    lines: ["+91 98053 38877"],
    href: "tel:+919805338877",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["glideinbir@gmail.com"],
    href: "mailto:glideinbir@gmail.com",
  },
  {
    icon: MapPin,
    title: "Find us",
    lines: ["Bir, Himachal Pradesh", "India"],
  },
  {
    icon: Clock,
    title: "Hours",
    lines: ["9:00 AM – 7:00 PM", "Every day"],
  },
];

export default function ContactPage() {
  return (
    <>
      <ModuleHero
        image="https://images.unsplash.com/photo-1769963608832-cc25836772e1?q=80&w=1920&h=1080&auto=format&fit=crop"
        imageAlt="A paraglider soaring against a forested mountain backdrop near the Bir Billing landing site"
        eyebrow="We're here to help"
        title="Contact"
        subtitle="Questions about a flight, course, stay, adventure, or a booking already made — reach out and we'll get back to you."
      />

      <Container>
        <div className="grid border-b border-border sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_INFO.map(({ icon: Icon, title, lines, href }, i) => {
            const content = (
              <>
                <Icon className="h-5 w-5 text-brand" />
                <p className="mono-label mt-5 text-muted">{title}</p>
                {lines.map((line) => (
                  <p key={line} className="mt-1.5 text-lg font-medium tracking-tight">
                    {line}
                  </p>
                ))}
              </>
            );
            const cls = `block py-8 sm:px-6 ${i > 0 ? "border-t border-border sm:border-t-0" : ""} ${
              i % 2 === 1 ? "sm:border-l" : ""
            } ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} ${i === 0 ? "sm:pl-0" : ""}`;
            return href ? (
              <a key={title} href={href} className={`${cls} transition-colors hover:bg-paper`}>
                {content}
              </a>
            ) : (
              <div key={title} className={cls}>
                {content}
              </div>
            );
          })}
        </div>

        <div className="grid gap-14 py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-20 md:py-24">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Write to us"
              title={
                <>
                  Send us <span className="text-brand">a message.</span>
                </>
              }
              description="Fill this in and we'll get back to you — or call/WhatsApp us directly for anything urgent."
            />
            <div className="mt-10">
              <ContactForm />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <div className="overflow-hidden rounded-xl border border-ink/10 bg-paper">
              <div className="relative h-72 w-full sm:h-96">
                <iframe
                  title="Bir Billing location"
                  className="h-full w-full border-0 grayscale-[35%]"
                  loading="lazy"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=76.68%2C32.02%2C76.76%2C32.08&layer=mapnik&marker=32.0499%2C76.7213"
                />
              </div>
              <div className="p-6">
                <p className="mono-label text-brand">32.05° N · 76.72° E</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">Bir Billing, Himachal Pradesh</h3>
                <p className="mt-2 leading-relaxed text-muted">
                  Launch site at Billing (2,400m) and landing site at Bir (1,500m) — about 70km from Dharamshala and
                  500km from Delhi.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </>
  );
}
