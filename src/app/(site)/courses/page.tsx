import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { courseService } from "@/server/modules/school/service";
import { Container } from "@/components/ui/card";
import { formatINR } from "@/lib/format";
import { ModuleHero } from "@/components/site/module-hero";
import { ModuleInfo } from "@/components/site/module-info";
import { ModuleMediaSection } from "@/components/site/module-media-section";
import { ListingCard, ListingGrid } from "@/components/site/listing-card";
import { stockPhoto } from "@/lib/stock-photos";
import { CatalogueBar } from "@/components/site/filter-tabs";
import { LinkButton } from "@/components/ui/button";
import { reviewService } from "@/server/modules/review/service";

export const metadata: Metadata = {
  title: "Paragliding Courses in Bir Billing — P1 to P4 Certification",
  description:
    "Learn to fly with a paragliding course at Bir Billing — P1 to P4 certification with experienced, BPA-certified instructors on real Himalayan terrain.",
  alternates: { canonical: "/courses" },
};

export default async function CoursesListPage() {
  const { items } = await courseService.listPublic({ page: 1, pageSize: 50 });
  const ratings = await reviewService.getRatingSummaries(
    "SCHOOL",
    items.map((course) => course.id),
  );

  return (
    <>
      <ModuleHero
        image="https://images.unsplash.com/photo-1506976697767-6c29c943ecbf?q=80&w=1920&h=1080&auto=format&fit=crop"
        imageAlt="A paraglider soaring over a forested mountain ridge at golden hour"
        index="02"
        eyebrow="Learn to fly"
        title="Paragliding Courses in Bir Billing"
        subtitle="From your first solo flight to full certification — learn from experienced, BPA-certified instructors on real Bir Billing terrain."
        highlights={["P1 to P4 certification", "8-14 day courses", "Small batch sizes"]}
      />

      <Container className="py-14 md:py-20">
        <CatalogueBar count={items.length} noun="course">
          <LinkButton href="/courses/instructors" variant="ghost" size="sm">
            Meet our instructors <ArrowRight className="h-4 w-4" />
          </LinkButton>
        </CatalogueBar>

        {items.length === 0 ? (
          <p className="py-16 text-muted">No courses are available right now.</p>
        ) : (
          <div className="mt-10">
            <ListingGrid>
              {items.map((course) => (
                <ListingCard
                  key={course.id}
                  headingLevel="h2"
                  href={`/courses/${course.slug}`}
                  image={course.media[0]?.url ?? stockPhoto("course", course.title)}
                  title={course.title}
                  description={course.description}
                  tag={course.level}
                  meta={`${course.durationDays} days`}
                  price={formatINR(course.fee.toString())}
                  rating={ratings.get(course.id)}
                />
              ))}
            </ListingGrid>
          </div>
        )}
      </Container>

      <ModuleMediaSection
        tags={["school", "flight"]}
        title={
          <>
            Life at <span className="text-brand">flying school.</span>
          </>
        }
        description="Ground handling, first launches and solo glides — what your training days look like."
      />

      <ModuleInfo
        heading="Learning to paraglide in Bir Billing"
        faqCategory="SCHOOL"
        paragraphs={[
          "A paragliding course takes you from zero to flying on your own. Beginner (P1–P2) courses start with ground handling — learning to inflate and steer the wing on the slope — then move to your first solo hops and short flights under radio guidance from the instructor.",
          "P3 builds height and thermalling so you can stay up and climb; P4 works toward cross-country flying and flying independently. Most people start with a 5–8 day P1–P2 course; going through P3 is around two weeks, weather depending.",
          "Training wing, harness, helmet and radio are included for the duration. Bir Billing's long season and gentle mornings make it one of the better places in India to learn. Each course page lists the exact syllabus, duration, batch dates and instructor.",
        ]}
      />
    </>
  );
}
