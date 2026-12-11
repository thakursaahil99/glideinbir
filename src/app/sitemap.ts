import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { packageService } from "@/server/modules/paragliding/service";
import { courseService, instructorService } from "@/server/modules/school/service";
import { hotelService } from "@/server/modules/hotel/service";
import { itemService } from "@/server/modules/adventure/service";
import { routeService } from "@/server/modules/travel/service";
import { blogService } from "@/server/modules/blog/service";
import { SEED_POSTS } from "@/content/blog";
import { LANDING_PAGES } from "@/content/landing-pages";

const siteUrl = SITE_URL;

// Without this, Next.js generates sitemap.xml once at build time and
// serves that same static file until the next deploy — a new package,
// hotel, or blog post added afterward silently wouldn't appear in it.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [flights, courses, hotels, adventures, routes, instructors, posts] = await Promise.all([
    packageService.listPublic({ page: 1, pageSize: 50 }),
    courseService.listPublic({ page: 1, pageSize: 50 }),
    hotelService.listPublic({ page: 1, pageSize: 50 }),
    itemService.listPublic({ page: 1, pageSize: 50 }),
    routeService.listPublic({ page: 1, pageSize: 50 }),
    instructorService.listPublic(),
    blogService.listPublic(),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/paragliding`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/gallery`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteUrl}/bir-billing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/courses`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/hotels`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/adventure`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/travel`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/faq`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${siteUrl}/courses/instructors`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/cancellation-policy`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const landingPages: MetadataRoute.Sitemap = LANDING_PAGES.map((p) => ({
    url: `${siteUrl}/${p.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const dynamicPages: MetadataRoute.Sitemap = [
    ...flights.items.map((pkg) => ({
      url: `${siteUrl}/paragliding/${pkg.slug}`,
      lastModified: pkg.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...courses.items.map((course) => ({
      url: `${siteUrl}/courses/${course.slug}`,
      lastModified: course.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...hotels.items.map((hotel) => ({
      url: `${siteUrl}/hotels/${hotel.slug}`,
      lastModified: hotel.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...adventures.items.map((item) => ({
      url: `${siteUrl}/adventure/${item.slug}`,
      lastModified: item.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...routes.items.map((route) => ({
      url: `${siteUrl}/travel/${route.slug}`,
      lastModified: route.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...instructors.map((instructor) => ({
      url: `${siteUrl}/courses/instructors/${instructor.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
    ...SEED_POSTS.filter((s) => !posts.some((p) => p.slug === s.slug)).map((s) => ({
      url: `${siteUrl}/blog/${s.slug}`,
      lastModified: new Date(s.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];

  return [...staticPages, ...landingPages, ...dynamicPages];
}
