import Link from "next/link";
import type { Metadata } from "next";
import { faqService } from "@/server/modules/faq/service";
import { Container } from "@/components/ui/card";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { SectionHeader } from "@/components/site/section-header";
import { JsonLd, faqPageJsonLd } from "@/components/site/json-ld";
import { SEED_FAQS } from "@/content/bir-billing";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Bir Billing Paragliding",
  description:
    "Answers about tandem paragliding, courses, hotels and booking in Bir Billing — season dates, safety, age and weight limits, how to get there, and more.",
  alternates: { canonical: "/faq" },
};

const CATEGORY_LABEL: Record<string, string> = {
  GENERAL: "General",
  PARAGLIDING: "Paragliding",
  SCHOOL: "Paragliding Courses",
  HOTEL: "Hotels",
};
const ORDER = ["GENERAL", "PARAGLIDING", "SCHOOL", "HOTEL"] as const;

export default async function FaqPage() {
  const dbFaqs = await faqService.listAllActive();

  // Admin-entered FAQs first, then the built-in seed set for that category.
  const grouped = new Map<string, { id: string; question: string; answer: string }[]>();
  for (const category of ORDER) grouped.set(category, []);
  for (const faq of dbFaqs) {
    grouped.get(faq.category)?.push({ id: faq.id, question: faq.question, answer: faq.answer });
  }
  SEED_FAQS.forEach((faq, i) => {
    grouped.get(faq.category)?.push({ id: `seed-${i}`, question: faq.question, answer: faq.answer });
  });

  const sections = ORDER.filter((c) => (grouped.get(c)?.length ?? 0) > 0);
  const allItems = sections.flatMap((c) => grouped.get(c)!);

  return (
    <Container className="py-16 md:py-24">
      <SectionHeader
        as="h1"
        eyebrow="Help"
        title={
          <>
            Frequently asked <span className="text-brand">questions.</span>
          </>
        }
        description={
          <>
            Everything people ask before booking a Bir Billing trip. Still stuck? Call{" "}
            <a href="tel:+919805338877" className="font-mono font-medium text-ink hover:text-brand">
              +91 98053 38877
            </a>{" "}
            or use the{" "}
            <Link href="/contact" className="font-medium text-ink underline underline-offset-4 hover:text-brand">
              contact page
            </Link>
            .
          </>
        }
      />

      <div className="mt-16 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
        <nav aria-label="FAQ sections" className="hidden lg:block">
          <ul className="space-y-1 border-l border-border">
            {sections.map((category, i) => (
              <li key={category}>
                <a
                  href={`#${category.toLowerCase()}`}
                  className="-ml-px flex items-baseline gap-3 border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-brand hover:text-ink"
                >
                  <span className="font-mono text-[11px]">{String(i + 1).padStart(2, "0")}</span>
                  {CATEGORY_LABEL[category]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-16">
          {sections.map((category, i) => (
            <section key={category} id={category.toLowerCase()} className="scroll-mt-24">
              <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight">
                <span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                {CATEGORY_LABEL[category]}
              </h2>
              <div className="mt-5">
                <FaqAccordion items={grouped.get(category)!} />
              </div>
            </section>
          ))}
        </div>
      </div>

      <JsonLd data={faqPageJsonLd(allItems)} />
    </Container>
  );
}
