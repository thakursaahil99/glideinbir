import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Not Vercel's Image Optimization: the plan's monthly quota ran out and
    // un-cached images failed with 402 (half the photos blank). Unsplash
    // resizes on its own CDN; our WebP stock photos are served as-is.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    remotePatterns: [
      // Local dev media served from /public/uploads via the local storage driver.
      // Add Cloudinary/S3 remote patterns here once cloud storage is wired up.
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  // No Content-Security-Policy here on purpose: Razorpay's checkout script
  // needs its own domains allowed for script/frame/connect, and getting
  // that wrong would silently break real payments — the one thing this
  // site can least afford. These four are safe, non-breaking baseline
  // hardening; add a carefully-tested CSP separately if needed later.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // microphone=(self) so the "Talk" voice assistant (Web Speech /
          // Vapi) can use the mic on our own origin; camera/geolocation off.
          { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" },
        ],
      },
    ];
  },

  // The "School" area was renamed to "Courses" — keep old links / any
  // already-indexed URLs alive.
  async redirects() {
    return [
      // One address for Google: www.glideinbir.com always lands on glideinbir.com.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.glideinbir.com" }],
        destination: "https://glideinbir.com/:path*",
        permanent: true,
      },
      // The old Vercel address moves to the real domain too (needed for
      // Search Console's change of address). Preview URLs are untouched.
      // The google…html verification file is still served here, so the old
      // address stays verified in Search Console while the move is processed.
      {
        source: "/:path((?!google[0-9a-f]+\\.html$).*)",
        has: [{ type: "host", value: "glideinbir.vercel.app" }],
        destination: "https://glideinbir.com/:path",
        permanent: true,
      },
      { source: "/school", destination: "/courses", permanent: true },
      { source: "/school/instructors", destination: "/courses/instructors", permanent: true },
      { source: "/school/instructors/:slug", destination: "/courses/instructors/:slug", permanent: true },
      { source: "/school/:slug", destination: "/courses/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
