/**
 * Compact black hero for inner pages. Includes top padding to clear the fixed
 * header, an orange eyebrow, a big condensed title ({{ }} → orange accent),
 * optional subtitle, and breadcrumbs.
 */
import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs,
}: PageHeroProps) {
  const parts = title.split(/(\{\{.*?\}\})/g);
  return (
    <section className="relative overflow-hidden bg-ink-900 pt-[150px] pb-[clamp(48px,8vw,96px)] lg:pt-[180px]">
      {/* Subtle orange glow */}
      <div
        className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-brand-orange/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-site relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 font-body text-xs uppercase tracking-[0.14em] text-line">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-brand-orange">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && (
                    <span className="text-ink-700" aria-hidden="true">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl font-display text-white text-[clamp(44px,8vw,84px)] leading-[0.95] tracking-[0.01em]">
          {parts.map((part, i) =>
            part.startsWith("{{") ? (
              <span key={i} className="text-brand-orange">
                {part.slice(2, -2)}
              </span>
            ) : (
              <span key={i}>{part}</span>
            ),
          )}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl font-body text-lg leading-relaxed text-line">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
