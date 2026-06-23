/**
 * Three quick jump-tiles directly under the hero: Detailing / Ceramic / Tint.
 * Overlaps the hero slightly for a layered, editorial feel.
 */
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { teasers } from "@/lib/content";

export default function ServicesTeaser() {
  return (
    <div className="relative z-10 -mt-16 lg:-mt-20">
      <div className="container-site">
        <div className="grid gap-4 sm:grid-cols-3">
          {teasers.map((t, i) => (
            <Reveal key={t.title} delay={i * 90}>
              <Link
                href={t.href}
                className="group flex h-full items-center gap-4 rounded-card bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.18)] transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-mist text-ink-900 transition-colors group-hover:bg-brand-orange group-hover:text-white">
                  <Icon name={t.icon} className="h-8 w-8" />
                </span>
                <span className="flex flex-col">
                  <span className="font-display text-2xl leading-none tracking-[0.02em] text-ink-900">
                    {t.title}
                  </span>
                  <span className="mt-1 font-body text-sm font-semibold uppercase tracking-[0.14em] text-brand-orange">
                    Explore →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
