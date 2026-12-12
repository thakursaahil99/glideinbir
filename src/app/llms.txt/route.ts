import { SITE_URL } from "@/lib/seo";
import { formatINR } from "@/lib/format";
import { LANDING_PAGES } from "@/content/landing-pages";
import { packageService } from "@/server/modules/paragliding/service";
import { courseService } from "@/server/modules/school/service";
import { itemService } from "@/server/modules/adventure/service";
import { routeService } from "@/server/modules/travel/service";

// /llms.txt (llmstxt.org): a plain-text map of the site for AI search
// tools such as ChatGPT search and Perplexity, so they can answer
// "paragliding in Bir" questions with the right pages and live prices.
export const revalidate = 3600;

export async function GET() {
  const [flights, courses, adventures, routes] = await Promise.all([
    packageService.listPublic({ page: 1, pageSize: 50 }),
    courseService.listPublic({ page: 1, pageSize: 50 }),
    itemService.listPublic({ page: 1, pageSize: 50 }),
    routeService.listPublic({ page: 1, pageSize: 50 }),
  ]);

  const line = (title: string, path: string, note: string) => `- [${title}](${SITE_URL}${path}): ${note}`;

  const text = [
    "# Glideinbir",
    "",
    "> Glideinbir books tandem paragliding flights, paragliding courses (P1–P4), stays, adventures and travel in Bir Billing, Himachal Pradesh, India — one of the world's top paragliding sites (takeoff at Billing, landing in Bir). Bookings are confirmed and paid on WhatsApp: +91 98053 38877.",
    "",
    "## Tandem paragliding flights",
    ...flights.items.map((p) =>
      line(p.title, `/paragliding/${p.slug}`, `about ${p.durationMinutes} min in the air, ${formatINR(p.price.toString())}`),
    ),
    "",
    "## Paragliding courses",
    ...courses.items.map((c) =>
      line(c.title, `/courses/${c.slug}`, `${c.durationDays} days, ${formatINR(c.fee.toString())}`),
    ),
    "",
    "## Adventures and stays",
    ...adventures.items.map((a) =>
      line(a.title, `/adventure/${a.slug}`, `${a.durationLabel}, from ${formatINR(a.price.toString())}`),
    ),
    line("Hotels in Bir Billing", "/hotels", "places to stay near the landing site"),
    "",
    "## Getting to Bir Billing",
    ...routes.items.map((r) =>
      line(r.title, `/travel/${r.slug}`, `${r.fromLocation} to ${r.toLocation}, ${r.durationLabel}, from ${formatINR(r.price.toString())}`),
    ),
    "",
    "## Guides",
    line("Bir Billing guide", "/bir-billing", "the place, season, altitude and how flying works"),
    ...LANDING_PAGES.map((p) => line(p.label, `/${p.slug}`, p.metaDescription)),
    "",
    "## Optional",
    line("FAQ", "/faq", "common questions about safety, weight limits, weather and booking"),
    line("Cancellation policy", "/cancellation-policy", "refunds and weather cancellations"),
    line("Contact", "/contact", "phone, WhatsApp and address"),
    "",
  ].join("\n");

  return new Response(text, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
