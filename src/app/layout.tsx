import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/seo";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ToastProvider } from "@/components/ui/toast";
import { PwaRegister } from "@/components/pwa-register";
import "./globals.css";

// Bricolage Grotesque carries headings and body text (its optical-size axis
// tightens it at display sizes and opens it up for reading); JetBrains Mono
// is the "instrument" face for labels, specs and numbers.
const sansFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f6f2eb",
};

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    // Search keywords first, brand last: Google cuts titles at about 60
    // characters, so the template adds only the brand to each page's title.
    default: "Paragliding in Bir Billing, India — Flights & Courses | Glideinbir",
    template: "%s | Glideinbir",
  },
  description:
    "Paragliding in Bir Billing, India's top flying site in the Himalayas. Book tandem flights, P1–P4 courses, stays, treks and travel, all in one place.",
  keywords: [
    "paragliding Bir Billing",
    "Bir Billing paragliding",
    "Glideinbir",
    "glide in Bir",
    "paragliding Himachal Pradesh",
    "Bir Billing",
    "Billing paragliding",
    "tandem paragliding India",
    "paragliding course Bir Billing",
    "paragliding school Bir Billing",
    "learn paragliding Bir Billing",
    "P1 P2 paragliding course",
    "Bir Billing hotels",
    "Bir Billing trekking",
    "Bir Billing camping",
    "Bir Billing paragliding price",
    "paragliding in Bir",
    "Bir paragliding",
    "paragliding in Himachal",
    "paragliding near Manali",
    "paragliding near Delhi",
    "paragliding near Dharamshala",
    "things to do in Bir",
    "paragliding in India",
    "best place for paragliding in India",
    "best paragliding spot in India",
    "best paragliding in Himachal",
    "paragliding in Manali",
    "Solang Valley paragliding",
    "learn paragliding in India",
    "paragliding course in India",
    "paragliding school in India",
    "paragliding in India for foreigners",
    "Himalayan paragliding",
    "paragliding holiday India",
    "Bir Billing weather",
    "Bir Billing tour package",
    "camping in Bir Billing",
    "paragliding near Chandigarh",
    "paragliding near Shimla",
    "paragliding near Amritsar",
    "paragliding near Ludhiana",
    "Bir Billing in winter",
    "Bir Billing in December",
    "bir billing paragliding kitne ka hai",
    "bir billing kaise jaye",
    "tandem paragliding price",
    "bungee jumping in Bir",
    "sky cycling Bir Billing",
    "Rajgundha trek",
    "Triund trek",
    "Bir Billing hostel",
    "Bir Billing cottage",
    "Delhi to Bir Billing Volvo",
  ],
  authors: [{ name: "Glideinbir" }],
  creator: "Glideinbir",
  robots: { index: true, follow: true },
  // Google Search Console HTML-tag verification; set GOOGLE_SITE_VERIFICATION in Vercel.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  alternates: { canonical: "/" },
  // Makes the site installable as the "Glideinbir AI" app (start_url /sahu).
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Glideinbir", statusBarStyle: "default" },
  other: { "apple-mobile-web-app-capable": "yes" },
  openGraph: {
    type: "website",
    siteName: "Glideinbir",
    title: "Glideinbir — Paragliding in Bir Billing",
    description:
      "Tandem paragliding flights, courses, hotels, adventures, and travel in Bir Billing, Himachal Pradesh — booked in one place.",
    url: siteUrl,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Glideinbir — Paragliding in Bir Billing",
    description:
      "Tandem paragliding flights, courses, hotels, adventures, and travel in Bir Billing, Himachal Pradesh — booked in one place.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${siteUrl}/#organization`,
  name: "Glideinbir",
  alternateName: "Glide in Bir",
  description:
    "Book tandem paragliding flights, paragliding courses, hotels, camping, trekking, and travel in Bir Billing, Himachal Pradesh.",
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  image: `${siteUrl}/hero.webp`,
  telephone: "+91-98053-38877",
  email: "glideinbir@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bir",
    addressRegion: "Himachal Pradesh",
    postalCode: "176077",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 32.05, longitude: 76.72 },
  areaServed: [
    { "@type": "Place", name: "Bir Billing, Himachal Pradesh" },
    { "@type": "AdministrativeArea", name: "Himachal Pradesh" },
  ],
  knowsAbout: [
    "Paragliding",
    "Tandem paragliding",
    "Paragliding courses",
    "Bir Billing",
    "Trekking in Himachal Pradesh",
    "Camping in Bir Billing",
    "Paragliding in India",
    "Paragliding training in India",
    "Himalayan paragliding",
  ],
  // Same hours as the contact page.
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "19:00",
  },
  hasMap: "https://www.openstreetmap.org/?mlat=32.0499&mlon=76.7213#map=13/32.0499/76.7213",
  currenciesAccepted: "INR",
  priceRange: "₹₹",
  sameAs: [
    "https://www.instagram.com/glide_in_bir_/",
    "https://www.facebook.com/glide_in_bir_",
  ],
};

// Lets Google show a sitelinks search box and ties the site name to the brand.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Glideinbir",
  alternateName: ["Glide in Bir", "Glideinbir Bir Billing Paragliding"],
  url: siteUrl,
  inLanguage: "en-IN",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${siteUrl}/search?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${monoFont.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <ToastProvider>{children}</ToastProvider>
        <PwaRegister />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
