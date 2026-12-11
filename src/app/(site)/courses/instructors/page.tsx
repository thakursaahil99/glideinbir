import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { instructorService } from "@/server/modules/school/service";
import { Container } from "@/components/ui/card";
import { CatalogueBar } from "@/components/site/filter-tabs";
import { StaggerGroup, StaggerItem } from "@/components/effects/scroll-reveal";
import { ModuleHero } from "@/components/site/module-hero";
import { stockPhoto } from "@/lib/stock-photos";

export const metadata: Metadata = {
  title: "Our Instructors — Bir Billing Paragliding Courses",
  description:
    "Meet the BPA-certified instructors teaching paragliding courses at Bir Billing — experience, certifications, and who you'll actually fly and train with.",
  alternates: { canonical: "/courses/instructors" },
};

export default async function InstructorsListPage() {
  const instructors = await instructorService.listPublic();

  return (
    <>
      <ModuleHero
        image="/stock/hero-instructors.webp"
        imageAlt="A certified pilot briefing a student before a paragliding flight"
        index="02"
        eyebrow="Who you'll fly with"
        title="Our instructors"
        subtitle="Every course on Glideinbir is taught by a real, named instructor — not a faceless team."
        highlights={["BPA-certified", "Years of Bir Billing experience", "Small batch sizes"]}
      />

      <Container className="py-14 md:py-20">
        <CatalogueBar count={instructors.length} noun="instructor" />
        {instructors.length === 0 ? (
          <p className="py-16 text-muted">No instructor profiles are published yet.</p>
        ) : (
          <StaggerGroup className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {instructors.map((instructor) => (
              <StaggerItem key={instructor.id}>
                <Link href={`/courses/instructors/${instructor.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface">
                    <Image
                      src={instructor.photoUrl ?? stockPhoto("instructor", instructor.name)}
                      alt={instructor.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                    {instructor.experienceYears != null && (
                      <span className="glass mono-label absolute left-3 top-3 rounded-md px-2 py-1 text-white">
                        {instructor.experienceYears}+ yrs
                      </span>
                    )}
                  </div>
                  <h2 className="mt-4 text-xl font-semibold tracking-tight transition-colors group-hover:text-brand">
                    {instructor.name}
                  </h2>
                  {instructor.certifications.length > 0 && (
                    <p className="mono-label mt-2 text-muted">
                      {instructor.certifications.slice(0, 2).join(" · ")}
                    </p>
                  )}
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </Container>
    </>
  );
}
