/**
 * Reusable full-width black CTA band (used mid-page and as the final closer).
 * High contrast: white text, orange Book Now pill, click-to-call phone.
 */
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { business } from "@/lib/content";

interface CtaBandProps {
  eyebrow?: string;
  /** Heading text; wrap the accent word with {{ }} → rendered orange */
  heading: string;
  subtext?: string;
  showPhone?: boolean;
  /** Stack centered (final closer) vs. split row (mid band) */
  layout?: "split" | "center";
}

/** Renders a heading string, coloring the word(s) wrapped in {{ }} orange. */
function AccentHeading({ text, className }: { text: string; className: string }) {
  const parts = text.split(/(\{\{.*?\}\})/g);
  return (
    <h2 className={className}>
      {parts.map((part, i) =>
        part.startsWith("{{") ? (
          <span key={i} className="text-brand-orange">
            {part.slice(2, -2)}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </h2>
  );
}

export default function CtaBand({
  eyebrow,
  heading,
  subtext,
  showPhone = false,
  layout = "split",
}: CtaBandProps) {
  const centered = layout === "center";
  return (
    <section className="bg-ink-900">
      <div
        className={`container-site flex gap-8 py-[clamp(48px,8vw,88px)] ${
          centered
            ? "flex-col items-center text-center"
            : "flex-col items-start justify-between md:flex-row md:items-center"
        }`}
      >
        <Reveal className={centered ? "max-w-2xl" : ""}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <AccentHeading
            text={heading}
            className="mt-3 font-display text-white text-[clamp(36px,6vw,72px)] leading-[0.98] tracking-[0.01em]"
          />
          {subtext && (
            <p
              className={`mt-4 font-body text-lg text-line ${
                centered ? "mx-auto max-w-xl" : "max-w-md"
              }`}
            >
              {subtext}
            </p>
          )}
        </Reveal>

        <Reveal
          delay={120}
          className={`flex flex-col items-start gap-4 sm:flex-row sm:items-center ${
            centered ? "justify-center" : "shrink-0"
          }`}
        >
          <Button href={business.bookingUrl} variant="accent">
            Book Now
          </Button>
          {showPhone && (
            <a
              href={business.phoneHref}
              className="font-display text-2xl tracking-[0.04em] text-white transition-colors hover:text-brand-orange"
            >
              {business.phoneDisplay}
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}
