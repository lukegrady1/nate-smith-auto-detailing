/**
 * Black footer: brand column + Services / Company / Contact, socials, and a
 * copyright bar with the current year.
 */
import Link from "next/link";
import Logo from "@/components/Logo";
import { SocialIcon } from "@/components/Icons";
import { business, navLinks, services, social } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-850 text-line">
      <div className="container-site grid grid-cols-2 gap-x-8 gap-y-10 py-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-14 lg:py-24">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-1 lg:pr-6">
          <Logo tone="light" height={88} />
          <p className="mt-5 max-w-xs text-base leading-relaxed text-line lg:mt-7 lg:text-lg">
            {business.description}
          </p>
          <Link
            href={business.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1 font-body text-base font-semibold uppercase tracking-[0.12em] text-brand-orange hover:underline lg:mt-6"
          >
            Book Now →
          </Link>
        </div>

        {/* Services */}
        <nav aria-label="Services">
          <h3 className="font-display text-2xl tracking-[0.08em] text-white lg:text-3xl">
            Services
          </h3>
          <ul className="mt-4 space-y-3 text-base lg:mt-6 lg:space-y-4 lg:text-lg">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link href={s.href} className="transition-colors hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company */}
        <nav aria-label="Company">
          <h3 className="font-display text-2xl tracking-[0.08em] text-white lg:text-3xl">
            Company
          </h3>
          <ul className="mt-4 space-y-3 text-base lg:mt-6 lg:space-y-4 lg:text-lg">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={business.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Store
              </Link>
            </li>
          </ul>
        </nav>

        {/* Contact */}
        <div className="col-span-2 lg:col-span-1">
          <h3 className="font-display text-2xl tracking-[0.08em] text-white lg:text-3xl">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-base lg:mt-6 lg:space-y-4 lg:text-lg">
            <li>{business.addressLine}</li>
            <li>
              <a href={business.phoneHref} className="transition-colors hover:text-white">
                {business.phoneDisplay}
              </a>
            </li>
            <li className="text-sm text-line/70 lg:text-base">
              Email: contact us via the booking store
            </li>
          </ul>

          <div className="mt-5 flex gap-3 lg:mt-7 lg:gap-4">
            {([
              ["facebook", social.facebook],
              ["instagram", social.instagram],
              ["youtube", social.youtube],
            ] as const).map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-700 text-white transition-colors hover:bg-brand-orange lg:h-14 lg:w-14"
              >
                <SocialIcon name={name} className="h-6 w-6 lg:h-7 lg:w-7" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-6 text-sm text-line/70 sm:flex-row lg:py-8">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>{business.city}</p>
        </div>
      </div>
    </footer>
  );
}
