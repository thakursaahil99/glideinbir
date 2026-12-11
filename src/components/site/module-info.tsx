import { Container } from "@/components/ui/card";
import { FaqBlock } from "./faq-block";
import { SEED_FAQS } from "@/content/bir-billing";

// "Field notes" block under a catalogue: real reading text on the left (for
// visitors and search engines), the matching FAQs on the right.
export function ModuleInfo({
  heading,
  paragraphs,
  faqCategory,
}: {
  heading: string;
  paragraphs: string[];
  faqCategory?: "PARAGLIDING" | "SCHOOL" | "HOTEL" | "GENERAL";
}) {
  const faqs = faqCategory
    ? SEED_FAQS.filter((f) => f.category === faqCategory).map((f) => ({
        question: f.question,
        answer: f.answer,
      }))
    : [];

  return (
    <section className="border-t border-border bg-surface">
      <Container className="grid gap-14 py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-20 md:py-24">
        <div>
          <p className="mono-label flex items-center gap-3 text-muted">
            <span aria-hidden className="h-px w-8 bg-current opacity-50" />
            Field notes
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">{heading}</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-ink/75">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
        {faqs.length > 0 && <FaqBlock items={faqs} />}
      </Container>
    </section>
  );
}
