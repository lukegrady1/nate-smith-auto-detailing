/**
 * Sticky bottom "Book Now" + call bar — mobile only. Keeps the primary CTA
 * always one tap away on phones.
 */
import { business } from "@/lib/content";

export default function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-ink-900/95 p-3 backdrop-blur lg:hidden">
      <a
        href={business.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 rounded-pill border border-white/30 px-4 py-3 font-display text-lg tracking-[0.04em] text-white"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Call
      </a>
      <a
        href={business.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-[1.4] items-center justify-center rounded-pill bg-brand-orange px-4 py-3 font-display text-lg tracking-[0.04em] text-white"
      >
        Book Now
      </a>
    </div>
  );
}
