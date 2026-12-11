"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clsx } from "clsx";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, Phone, Search, X } from "lucide-react";
import { Container } from "@/components/ui/card";
import { LogoutButton } from "./logout-button";
import { Logo } from "./brand";

const NAV_LINKS = [
  { href: "/paragliding", label: "Paragliding" },
  { href: "/courses", label: "Courses" },
  { href: "/hotels", label: "Stays" },
  { href: "/adventure", label: "Adventure" },
  { href: "/travel", label: "Travel" },
  { href: "/gallery", label: "Gallery" },
];

// The mobile sheet also carries the pages the desktop bar leaves to the footer.
const MORE_LINKS = [
  { href: "/bir-billing", label: "Bir Billing guide" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

const QUICK_SEARCHES = ["Tandem", "P1 course", "Cottage", "Triund", "Volvo"];

const EASE = [0.16, 1, 0.3, 1] as const;

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ user }: { user: { name: string } | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);

  // Firm up once the page moves; tuck away while scrolling down, back on scroll up.
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 8);
    setTucked(y > 280 && y > prev + 2);
    if (y < prev - 2) setTucked(false);
  });
  const hidden = tucked && !mobileOpen && !searchOpen;

  function runSearch(raw: string) {
    const q = raw.trim();
    if (!q) return;
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  // Close menus on navigation — adjusted during render rather than in an
  // effect, which would cost an extra render pass.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // "/" opens search from anywhere (unless typing in a field); Esc closes.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if (e.key === "/" && !typing) {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: EASE }}
      className={clsx(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        scrolled || searchOpen || mobileOpen
          ? "border-ink/10 bg-canvas/90 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-canvas",
      )}
    >
      <Container className="flex h-16 items-center gap-4">
        <Logo />

        <nav aria-label="Main" className="ml-6 hidden items-center lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "relative px-3 py-2 text-[14.5px] font-medium transition-colors",
                  active ? "text-ink" : "text-ink/60 hover:text-ink",
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-brand"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={searchOpen ? "Close search" : "Search"}
            aria-expanded={searchOpen}
            className="flex h-9 items-center gap-2 rounded-lg px-2.5 text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
          >
            {searchOpen ? <X className="h-[18px] w-[18px]" /> : <Search className="h-[18px] w-[18px]" />}
            <span className="hidden text-sm font-medium xl:inline">Search</span>
            <kbd className="hidden rounded border border-ink/15 px-1.5 font-mono text-[10px] text-muted xl:inline">/</kbd>
          </button>

          <a
            href="tel:+919805338877"
            className="hidden h-9 items-center gap-2 rounded-lg px-2.5 font-mono text-[12.5px] text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink xl:flex"
          >
            <Phone className="h-3.5 w-3.5" />
            +91 98053 38877
          </a>

          <div className="hidden items-center gap-3 pl-2 md:flex">
            {user ? (
              <>
                <Link
                  href="/account/bookings"
                  className="max-w-[9rem] truncate text-sm font-medium text-ink/80 hover:text-ink"
                >
                  {user.name}
                </Link>
                <LogoutButton />
              </>
            ) : (
              <Link href="/login" className="text-sm font-medium text-ink/70 hover:text-ink">
                Log in
              </Link>
            )}
          </div>

          <Link
            href="/paragliding"
            className="ml-2 hidden items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand sm:inline-flex"
          >
            Book a flight
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg text-ink hover:bg-ink/5 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Search panel — drops down under the bar. */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute inset-x-0 top-full border-b border-ink/10 bg-canvas shadow-[0_24px_40px_-24px_rgb(23_19_15/0.35)]"
          >
            <Container className="py-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runSearch(searchQuery);
                }}
                className="flex items-center gap-3 border-b-2 border-ink pb-3"
              >
                <Search className="h-6 w-6 shrink-0 text-brand" />
                <input
                  ref={searchInput}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search flights, courses, stays, treks…"
                  aria-label="Search"
                  className="w-full bg-transparent text-2xl font-medium tracking-tight outline-none placeholder:text-ink/30 md:text-3xl"
                />
                <button
                  type="submit"
                  className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark sm:inline-flex"
                >
                  Search <ArrowRight className="h-4 w-4" />
                </button>
              </form>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="mono-label mr-1 text-muted">Try</span>
                {QUICK_SEARCHES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => runSearch(q)}
                    className="rounded-md border border-ink/10 bg-paper px-2.5 py-1 text-sm text-ink/80 transition-colors hover:border-brand hover:text-brand"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile sheet — every link, big and numbered. */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-canvas text-ink lg:hidden"
          >
            <Container className="relative flex min-h-full flex-col py-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runSearch(searchQuery);
                }}
                className="relative"
              >
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search flights, stays, treks…"
                  aria-label="Search"
                  className="w-full rounded-lg border border-ink/15 bg-paper py-3 pl-9 pr-3 text-base text-ink outline-none placeholder:text-ink/40 focus:border-brand"
                />
              </form>

              <motion.ul
                className="mt-6"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}
              >
                {NAV_LINKS.map((link, i) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <motion.li
                      key={link.href}
                      variants={{
                        hidden: { opacity: 0, y: 12 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
                      }}
                      className="border-b border-ink/10"
                    >
                      <Link href={link.href} className="flex items-baseline gap-4 py-3.5">
                        <span className="font-mono text-xs text-muted">0{i + 1}</span>
                        <span
                          className={clsx(
                            "text-[2rem] font-semibold leading-none tracking-[-0.04em]",
                            active ? "text-brand" : "text-ink",
                          )}
                        >
                          {link.label}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {MORE_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} className="text-sm text-muted hover:text-ink">
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-10">
                <a href="tel:+919805338877" className="flex items-center gap-2 font-mono text-sm text-ink/80">
                  <Phone className="h-4 w-4 text-brand" />
                  +91 98053 38877
                </a>
                <div className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-5">
                  {user ? (
                    <>
                      <Link href="/account/bookings" className="flex-1 truncate font-medium">
                        {user.name}
                      </Link>
                      <LogoutButton />
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        className="flex-1 rounded-lg border border-ink/20 py-3 text-center font-medium"
                      >
                        Log in
                      </Link>
                      <Link
                        href="/register"
                        className="flex-1 rounded-lg bg-brand py-3 text-center font-semibold text-white"
                      >
                        Sign up
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
