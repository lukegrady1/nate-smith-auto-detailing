/**
 * Standard section heading: orange eyebrow + big condensed H2 where the word(s)
 * wrapped in {{ }} render in brand orange. Optional supporting intro paragraph.
 */
import Reveal from "@/components/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  /** Wrap accent word(s) in {{ }} */
  heading: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}

export default function SectionHeading({
  eyebrow,
  heading,
  intro,
  align = "left",
  tone = "dark",
}: SectionHeadingProps) {
  const parts = heading.split(/(\{\{.*?\}\})/g);
  const headColor = tone === "light" ? "text-white" : "text-ink-900";
  const introColor = tone === "light" ? "text-line" : "text-ink-700";

  return (
    <Reveal
      className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2
        className={`mt-3 font-display text-[clamp(36px,6vw,76px)] leading-[0.98] tracking-[0.01em] ${headColor}`}
      >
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
      {intro && (
        <p className={`mt-5 font-body text-lg leading-relaxed ${introColor}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
