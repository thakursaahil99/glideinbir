import type { Metadata } from "next";

// Account screens stay out of search results.
export const metadata: Metadata = {
  title: "Reset password",
  description: "Reset password to manage your Glideinbir bookings.",
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
