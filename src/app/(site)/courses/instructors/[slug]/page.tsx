import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { instructorService } from "@/server/modules/school/service";
import { Container } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ArrowRight, Award, Mail, Phone } from "lucide-react";
import { stockPhoto } from "@/lib/stock-photos";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const instructor = await instructorService.getBySlug(slug);
    return {
      title: `${instructor.name} — Instructor, Bir Billing Paragliding Courses`,
      description:
        instructor.bio ?? `${instructor.name}, a paragliding course instructor at Bir Billing.`,
      alternates: { canonical: `/courses/instructors/${slug}` },
    };
  } catch {
    return { title: "Instructor" };
  }
}

export default async function InstructorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const instructor = await instructorService.getBySlug(slug).catch(() => null);
  if (!instructor) notFound();

  return (
    <Container className="pb-24 pt-8 md:pt-10">
      <Breadcrumbs
        items={[
          { label: "Courses", href: "/courses" },
          { label: "Instructors", href: "/courses/instructors" },
          { label: instructor.name },
        ]}
      />

      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface">
            <Image
              src={instructor.photoUrl ?? stockPhoto("instructor", instructor.name)}
              alt={instructor.name}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          {(instructor.contactEmail || instructor.contactPhone) && (
            <div className="mt-5 divide-y divide-border border-y border-border">
              {instructor.contactEmail && (
                <a href={`mailto:${instructor.contactEmail}`} className="flex items-center gap-3 py-3 text-sm hover:text-brand">
                  <Mail className="h-4 w-4 text-brand" /> {instructor.contactEmail}
                </a>
              )}
              {instructor.contactPhone && (
                <a href={`tel:${instructor.contactPhone}`} className="flex items-center gap-3 py-3 font-mono text-sm hover:text-brand">
                  <Phone className="h-4 w-4 text-brand" /> {instructor.contactPhone}
                </a>
              )}
            </div>
          )}
        </div>

        <div>
          <p className="mono-label text-brand">Instructor</p>
          <h1 className="mt-4 text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
            {instructor.name}
          </h1>
          {instructor.experienceYears != null && (
            <p className="mt-6 flex items-baseline gap-3 border-y border-border py-4">
              <span className="text-4xl font-semibold tabular-nums tracking-tight">{instructor.experienceYears}+</span>
              <span className="mono-label text-muted">years of flying experience</span>
            </p>
          )}

          {instructor.certifications.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {instructor.certifications.map((cert) => (
                <li key={cert} className="mono-label inline-flex items-center gap-1.5 rounded-md bg-brand/10 px-2.5 py-1.5 text-brand-dark">
                  <Award className="h-3.5 w-3.5" />
                  {cert}
                </li>
              ))}
            </ul>
          )}

          {instructor.bio && (
            <p className="mt-8 whitespace-pre-line text-[17px] leading-relaxed text-ink/85">{instructor.bio}</p>
          )}

          <div className="mt-10 rounded-xl border border-brand/20 bg-brand/[0.06] p-7">
            <p className="text-2xl font-semibold tracking-tight">
              Want to train with {instructor.name.split(" ")[0]}?
            </p>
            <p className="mt-2 text-muted">Browse paragliding courses — every batch lists its instructor before you book.</p>
            <LinkButton href="/courses" className="mt-6">
              View courses <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>
        </div>
      </div>
    </Container>
  );
}
