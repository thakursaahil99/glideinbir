import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { LANDING_PAGES } from "@/content/landing-pages";
import { Logo } from "./brand";

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Book",
    links: [
      { href: "/paragliding", label: "Tandem paragliding" },
      { href: "/courses", label: "Paragliding courses" },
      { href: "/hotels", label: "Stays" },
      { href: "/adventure", label: "Adventure" },
      { href: "/travel", label: "Travel" },
    ],
  },
  {
    title: "Plan",
    links: [
      { href: "/bir-billing", label: "Bir Billing guide" },
      { href: "/blog", label: "Blog" },
      { href: "/gallery", label: "Gallery" },
      { href: "/courses/instructors", label: "Instructors" },
      { href: "/faq", label: "FAQs" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
      { href: "/terms", label: "Terms of service" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/cancellation-policy", label: "Cancellation & refunds" },
      { href: "/credits", label: "Photo credits" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface text-ink">
      {/* Soft warm wash behind the closing call to action. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(60%_80%_at_10%_0%,rgb(255_106_0/0.14),transparent_70%),radial-gradient(50%_70%_at_95%_10%,rgb(251_191_36/0.14),transparent_70%)]"
      />

      <Container className="relative">
        {/* Closing call to action */}
        <div className="grid gap-10 border-b border-ink/10 py-20 md:grid-cols-[1.4fr_1fr] md:items-end md:py-24">
          <div>
            <p className="mono-label flex items-center gap-3 text-muted">
              <span className="text-brand">↗</span> Billing · 2,400 m · takeoff
            </p>
            <h2 className="mt-5 text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
              The ridge is ready
              <br />
              <span className="text-brand">when you are.</span>
            </h2>
          </div>
          <div className="md:justify-self-end">
            <p className="max-w-sm text-muted">
              Flights, courses, stays, treks and the bus in — pick what you want and check out once.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton href="/paragliding" size="lg">
                Book a flight <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/contact" variant="ghost" size="lg">
                Talk to us
              </LinkButton>
            </div>
          </div>
        </div>

        {/* Directory */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">
              Tandem flights, courses, stays, adventures and travel in Bir Billing — run from Bir, booked in one
              place.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm">
              <li>
                <a href="tel:+917018157169" className="flex items-center gap-2.5 font-mono text-ink/75 hover:text-ink">
                  <Phone className="h-4 w-4 text-brand" /> +91 70181 57169
                </a>
              </li>
              <li>
                <a href="mailto:glideinbir@gmail.com" className="flex items-center gap-2.5 text-ink/75 hover:text-ink">
                  <Mail className="h-4 w-4 text-brand" /> glideinbir@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-ink/75">
                <MapPin className="h-4 w-4 text-brand" /> Bir, Himachal Pradesh
              </li>
            </ul>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="mono-label text-muted">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-draw text-[15px] text-ink/80 hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Guides for the searches people make before they book */}
        <nav aria-label="Paragliding guides" className="border-t border-ink/10 py-8">
          <p className="mono-label text-muted">Guides</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
            {LANDING_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="text-ink/70 hover:text-brand">
                  {p.h1}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      {/* Signature: the name set huge, cut off by the page edge. */}
      <div aria-hidden className="relative select-none overflow-hidden">
        <p className="-mb-[0.22em] whitespace-nowrap text-center text-[clamp(4.5rem,19vw,17rem)] font-semibold leading-none tracking-[-0.06em] text-ink/[0.05]">
          glideinbir
        </p>
      </div>

      <div className="relative border-t border-ink/10 bg-canvas">
        <Container className="flex flex-col gap-2 py-5 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Glideinbir. All rights reserved.</span>
          <span>32.05° N · 76.72° E — Bir Billing, Himachal Pradesh</span>
          <span>
            Website by Sahil Thakur ·{" "}
            <a
              href="https://wa.me/919805338877"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              +91 98053 38877
            </a>
          </span>
        </Container>
      </div>
    </footer>
  );
}
