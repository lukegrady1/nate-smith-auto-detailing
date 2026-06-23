/**
 * Image-topped service card. Lifts on hover (desktop) and reveals the blurb;
 * on mobile the blurb shows by default.
 */
import Img from "@/components/Img";
import { Icon } from "@/components/Icons";
import type { ServiceIcon } from "@/lib/content";

interface ServiceCardProps {
  title: string;
  blurb: string;
  href: string;
  img: string;
  alt: string;
  icon: ServiceIcon;
}

export default function ServiceCard({
  title,
  blurb,
  href,
  img,
  alt,
  icon,
}: ServiceCardProps) {
  return (
    <a
      href={href}
      className="group flex flex-col overflow-hidden rounded-card bg-white shadow-[0_6px_24px_rgba(0,0,0,0.10)] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_14px_40px_rgba(0,0,0,0.20)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden">
        <Img
          src={img}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-ink-900/85 text-brand-orange backdrop-blur-sm">
          <Icon name={icon} className="h-6 w-6" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl leading-none tracking-[0.01em] text-ink-900">
          {title}
        </h3>
        {/* Blurb: always visible on mobile, reveal on hover from md up */}
        <p className="mt-3 max-h-40 text-[15px] leading-relaxed text-ink-700 opacity-100 transition-all duration-300 md:mt-0 md:max-h-0 md:overflow-hidden md:opacity-0 md:group-hover:mt-3 md:group-hover:max-h-40 md:group-hover:opacity-100">
          {blurb}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 font-body text-sm font-semibold uppercase tracking-[0.12em] text-brand-orange">
          Learn more
          <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </a>
  );
}
