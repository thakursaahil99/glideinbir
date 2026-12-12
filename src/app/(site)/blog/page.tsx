import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { blogService } from "@/server/modules/blog/service";
import { Container } from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import { SectionHeader } from "@/components/site/section-header";
import { ListingCard, ListingGrid } from "@/components/site/listing-card";
import { SEED_POSTS, titleKey } from "@/content/blog";
import { stockPhoto } from "@/lib/stock-photos";

export const metadata: Metadata = {
  title: "Blog — Bir Billing Travel & Paragliding Guides",
  description:
    "Guides for planning a Bir Billing trip — when to visit, how to get there, is it safe, which course to take, and what to pack.",
  alternates: { canonical: "/blog" },
};

type Row = { slug: string; title: string; excerpt: string; publishedAt: Date; coverImage: string | null };

export default async function BlogListPage() {
  const dbPosts = await blogService.listPublic();
  const dbSlugs = new Set(dbPosts.map((p) => p.slug));
  const dbTitles = new Set(dbPosts.map((p) => titleKey(p.title)));

  const rows: Row[] = [
    ...dbPosts.map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      publishedAt: p.publishedAt,
      coverImage: p.coverImage ?? stockPhoto("blog", p.title),
    })),
    ...SEED_POSTS.filter((p) => !dbSlugs.has(p.slug) && !dbTitles.has(titleKey(p.title))).map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      publishedAt: new Date(p.publishedAt),
      coverImage: stockPhoto("blog", p.title),
    })),
  ].sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

  const [lead, ...rest] = rows;

  return (
    <Container className="py-16 md:py-24">
      <SectionHeader
        as="h1"
        eyebrow="Guides"
        title={
          <>
            Bir Billing <span className="text-brand">travel guides.</span>
          </>
        }
        description="Practical guides for planning your trip — before you book."
      />

      {!lead ? (
        <p className="mt-12 text-muted">Nothing published yet — check back soon.</p>
      ) : (
        <>
          <Link
            href={`/blog/${lead.slug}`}
            className="group mt-14 grid overflow-hidden rounded-xl border border-ink/10 bg-paper lg:grid-cols-[1.3fr_1fr]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-surface lg:aspect-auto lg:min-h-[24rem]">
              {lead.coverImage && (
                <Image src={lead.coverImage} alt={lead.title} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
              )}
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="mono-label text-brand">Latest · {formatDate(lead.publishedAt)}</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] transition-colors group-hover:text-brand md:text-4xl">
                {lead.title}
              </h2>
              <p className="mt-4 line-clamp-3 leading-relaxed text-muted">{lead.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                Read the guide
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </span>
            </div>
          </Link>

          {rest.length > 0 && (
            <div className="mt-16">
              <ListingGrid>
                {rest.map((post) => (
                  <ListingCard
                    key={post.slug}
                    headingLevel="h2"
                    href={`/blog/${post.slug}`}
                    image={post.coverImage ?? "/placeholder.svg"}
                    title={post.title}
                    description={post.excerpt}
                    meta={formatDate(post.publishedAt)}
                  />
                ))}
              </ListingGrid>
            </div>
          )}
        </>
      )}
    </Container>
  );
}
