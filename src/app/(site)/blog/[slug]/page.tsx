import Image from "next/image";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { blogService } from "@/server/modules/blog/service";
import { Container } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ArticleBody } from "@/components/site/article-body";
import { JsonLd, breadcrumbJsonLd } from "@/components/site/json-ld";
import { formatDate } from "@/lib/format";
import { SEED_POSTS, titleKey } from "@/content/blog";
import { env } from "@/config/env";
import { stockPhoto } from "@/lib/stock-photos";
import { absoluteUrl } from "@/lib/seo";

const siteUrl = env.NEXT_PUBLIC_SITE_URL;

type Article = {
  title: string;
  excerpt: string;
  body: string;
  publishedAt: Date;
  coverImage: string | null;
};

async function getArticle(slug: string): Promise<Article | null> {
  const post = await blogService.getBySlug(slug).catch(() => null);
  if (post) {
    return {
      title: post.title,
      excerpt: post.excerpt,
      body: post.body,
      publishedAt: post.publishedAt,
      coverImage: post.coverImage ?? stockPhoto("blog", post.title),
    };
  }
  const seed = SEED_POSTS.find((p) => p.slug === slug);
  if (seed) {
    // An admin post with the same title replaces the seed guide: one URL per
    // topic, so the two never compete in Google.
    const duplicate = (await blogService.listPublic().catch(() => [])).find(
      (p) => p.slug !== slug && titleKey(p.title) === titleKey(seed.title),
    );
    if (duplicate) permanentRedirect(`/blog/${duplicate.slug}`);
    return {
      title: seed.title,
      excerpt: seed.excerpt,
      body: seed.body,
      publishedAt: new Date(seed.publishedAt),
      coverImage: stockPhoto("blog", seed.title),
    };
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Blog" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <article>
      <Container className="max-w-[880px] pb-10 pt-8 md:pt-10">
        <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: article.title }]} />
        <p className="mono-label text-brand">Guide · {formatDate(article.publishedAt)}</p>
        <h1 className="mt-5 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1] tracking-[-0.045em]">
          {article.title}
        </h1>
        <p className="mt-6 text-xl leading-relaxed text-muted">{article.excerpt}</p>
      </Container>

      {article.coverImage && (
        <Container className="max-w-[1100px]">
          <div className="relative aspect-[21/10] w-full overflow-hidden rounded-xl bg-surface">
            <Image src={article.coverImage} alt={article.title} fill priority sizes="(min-width: 1100px) 1100px, 100vw" className="object-cover" />
          </div>
        </Container>
      )}

      <Container className="max-w-[720px] pb-24">
        <ArticleBody body={article.body} />

        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: article.title,
              description: article.excerpt,
              datePublished: article.publishedAt.toISOString(),
              dateModified: article.publishedAt.toISOString(),
              ...(article.coverImage ? { image: [absoluteUrl(article.coverImage)] } : {}),
              author: { "@type": "Organization", name: "Glideinbir", url: siteUrl },
              publisher: {
                "@type": "Organization",
                name: "Glideinbir",
                logo: { "@type": "ImageObject", url: `${siteUrl}/icon.svg` },
              },
              mainEntityOfPage: `${siteUrl}/blog/${slug}`,
            },
            breadcrumbJsonLd(siteUrl, [
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: article.title, path: `/blog/${slug}` },
            ]),
          ]}
        />
      </Container>
    </article>
  );
}
