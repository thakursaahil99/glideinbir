import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, breadcrumbJsonLd, courseJsonLd } from "@/components/site/json-ld";
import { SITE_URL, absoluteUrl, pageOpenGraph, seoDescription } from "@/lib/seo";
import { reviewService } from "@/server/modules/review/service";
import { courseService, batchService } from "@/server/modules/school/service";
import { getCurrentUser } from "@/server/auth/guards";
import { BookSchoolWidget } from "@/components/site/book-school-widget";
import { MediaSection } from "@/components/site/media-section";
import { DetailSplit, PriceCard, DetailTag } from "@/components/site/detail-split";
import { ReviewsSection } from "@/components/site/reviews-section";
import { FaqSection } from "@/components/site/faq-section";
import { SectionSkeleton } from "@/components/site/section-skeleton";
import { formatINR } from "@/lib/format";
import { StaggerGroup, StaggerItem } from "@/components/effects/scroll-reveal";
import { stockPhoto, withStockGallery } from "@/lib/stock-photos";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const course = await courseService.getBySlug(slug);
    const description = seoDescription(
      `${course.title}: paragliding course in Bir Billing, Himachal — ${course.durationDays} days, ${formatINR(course.fee.toString())}`,
      course.description,
    );
    return {
      title: `${course.title} in Bir Billing — ${formatINR(course.fee.toString())}`,
      description,
      alternates: { canonical: `/courses/${slug}` },
      openGraph: pageOpenGraph({
        title: course.title,
        description,
        path: `/courses/${slug}`,
        image: course.media[0]?.url ?? stockPhoto("course", course.title),
      }),
    };
  } catch {
    return { title: "Paragliding Course" };
  }
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [course, user, batches] = await Promise.all([
    courseService.getBySlug(slug).catch(() => null),
    getCurrentUser(),
    batchService.listForCourseSlug(slug).catch(() => []),
  ]);
  if (!course) notFound();
  const syllabus = course.syllabus as { title: string; description: string }[];

  const galleryImages = withStockGallery(course.media.map((m) => m.url), "course", course.title);
  const rating = await reviewService.listApproved("SCHOOL", course.id).catch(() => null);

  return (
    <DetailSplit
      images={galleryImages}
      breadcrumbs={[{ label: "Courses", href: "/courses" }, { label: course.title }]}
      imageAlt={course.title}
      media={<MediaSection kind="course" name={course.title} />}
      badge={<DetailTag>{course.level}</DetailTag>}
      title={course.title}
      subtitle={`${course.location} · ${course.durationDays} days`}
      price={formatINR(course.fee.toString())}
      priceUnit="per student"
      sidebar={
        <PriceCard price={formatINR(course.fee.toString())} unit="per student">
          <BookSchoolWidget
            courseId={course.id}
            fee={course.fee.toNumber()}
            isLoggedIn={Boolean(user)}
            customer={user ? { name: user.name, email: user.email, phone: user.phone } : undefined}
            batches={batches.map((batch) => ({
              id: batch.id,
              startDate: batch.startDate.toISOString(),
              endDate: batch.endDate.toISOString(),
              maxStudents: batch.maxStudents,
              bookedSeats: batch.bookedSeats,
              instructor: { name: batch.instructor.name },
            }))}
          />
        </PriceCard>
      }
    >
      <p className="whitespace-pre-line text-[17px] leading-relaxed text-ink/85">{course.description}</p>

      {syllabus.length > 0 && (
        <div className="mt-12">
          <h2 className="mono-label text-muted">Syllabus</h2>
          <StaggerGroup className="mt-4 border-t border-ink/15" staggerDelay={0.08}>
            {syllabus.map((item, index) => (
              <StaggerItem key={item.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink/15 py-5">
                <span className="font-mono text-sm text-brand">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-lg font-semibold tracking-tight">{item.title}</p>
                  <p className="mt-1 leading-relaxed text-muted">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      )}

      <Suspense fallback={<SectionSkeleton />}>
        <FaqSection category="SCHOOL" targetId={course.id} />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <ReviewsSection targetType="SCHOOL" targetId={course.id} />
      </Suspense>
      <JsonLd
        data={[
          courseJsonLd({
            url: absoluteUrl(`/courses/${slug}`),
            name: course.title,
            description: course.description.slice(0, 300),
            images: galleryImages.map(absoluteUrl),
            fee: course.fee.toNumber(),
            durationDays: course.durationDays,
            rating,
          }),
          breadcrumbJsonLd(SITE_URL, [{ name: "Home", path: "/" }, { name: "Courses", path: "/courses" }, { name: course.title, path: `/courses/${slug}` }]),
        ]}
      />
    </DetailSplit>
  );
}
