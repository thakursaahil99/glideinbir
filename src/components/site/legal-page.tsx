import { Container } from "@/components/ui/card";

export function LegalPage({ title, body }: { title: string; body: string }) {
  const paragraphs = body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  return (
    <Container className="py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
        <div>
          <p className="mono-label flex items-center gap-3 text-muted">
            <span aria-hidden className="h-px w-8 bg-current opacity-50" />
            Legal
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-5xl">{title}</h1>
        </div>
        <div className="max-w-2xl space-y-5 border-t border-ink/15 pt-8 leading-relaxed text-ink/85 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          {paragraphs.map((p, i) => (
            <p key={i} className="whitespace-pre-line">
              {p}
            </p>
          ))}
        </div>
      </div>
    </Container>
  );
}
