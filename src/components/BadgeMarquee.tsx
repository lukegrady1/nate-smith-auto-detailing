/**
 * Auto-scrolling badge strip. Content is duplicated so the -50% keyframe loops
 * seamlessly. Pauses on hover; honors reduced-motion (animation disabled in CSS).
 */
interface BadgeMarqueeProps {
  items: string[];
  variant?: "dark" | "light";
}

export default function BadgeMarquee({ items, variant = "dark" }: BadgeMarqueeProps) {
  const isDark = variant === "dark";
  const band = isDark ? "bg-ink-900 text-white" : "bg-mist text-ink-900";

  return (
    <section
      aria-label="What we do"
      className={`group overflow-hidden border-y border-white/10 py-5 ${band}`}
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {/* Two identical copies for a seamless loop */}
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1}
          >
            {items.map((item) => (
              <li key={`${copy}-${item}`} className="flex items-center">
                <span className="px-6 font-display text-2xl tracking-[0.06em] sm:text-3xl">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rotate-45 bg-brand-orange"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
