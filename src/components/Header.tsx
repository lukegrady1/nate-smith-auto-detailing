"use client";

/**
 * Sticky header. Transparent over the hero, then solid white + shadow on scroll.
 * Mobile: hamburger opens a full-screen black overlay menu with the Book Now
 * CTA pinned at the bottom.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import Button from "@/components/Button";
import { business, navLinks } from "@/lib/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Solid header only matters on the homepage (which has a dark hero behind it).
  const overHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !overHero;
  const linkColor = solid ? "text-ink-900" : "text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-white shadow-[0_2px_20px_rgba(0,0,0,0.08)]" : "bg-transparent"
      }`}
    >
      <div className="container-site flex h-24 items-center justify-between lg:h-32">
        <Logo tone={solid ? "dark" : "light"} height={76} />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`group relative font-body text-lg font-medium tracking-wide transition-colors hover:text-brand-orange ${linkColor}`}
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-brand-orange transition-all duration-200 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-7 lg:flex">
          <a
            href={business.phoneHref}
            className={`font-display text-2xl tracking-[0.04em] transition-colors hover:text-brand-orange ${linkColor}`}
          >
            {business.phoneDisplay}
          </a>
          <Button
            href={business.bookingUrl}
            variant="accent"
            className="px-8 py-4 text-xl"
          >
            Book Now
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className={`lg:hidden ${linkColor}`}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-ink-900 transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="container-site flex h-24 items-center justify-between lg:h-32">
          <Logo tone="light" height={76} />
          <button
            type="button"
            className="text-white"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav
          className="container-site flex flex-1 flex-col justify-center gap-2"
          aria-label="Mobile"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-4 font-display text-4xl tracking-[0.04em] text-white transition-colors hover:text-brand-orange"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={business.phoneHref}
            className="mt-6 font-display text-2xl tracking-[0.04em] text-brand-orange"
          >
            {business.phoneDisplay}
          </a>
        </nav>

        <div className="container-site pb-10">
          <Button href={business.bookingUrl} variant="accent" className="w-full">
            Book Now
          </Button>
        </div>
      </div>
    </header>
  );
}
