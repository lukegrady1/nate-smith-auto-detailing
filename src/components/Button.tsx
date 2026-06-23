/**
 * Pill button / link. Primary CTA everywhere is "Book Now" (accent variant).
 * Renders an <a> — external links (Square store) get target/rel automatically.
 */
import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "accent" | "ghost" | "light";

interface ButtonProps {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  /** Force-open in a new tab (auto-detected for http links otherwise) */
  external?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 font-display text-[18px] tracking-[0.04em] " +
  "px-6 py-3 rounded-pill transition-[transform,background-color,color] duration-150 " +
  "hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none " +
  "focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink-900 text-white hover:bg-ink-850 ring-offset-white",
  accent: "bg-brand-orange text-white hover:bg-brand-orange2 ring-offset-white",
  ghost:
    "bg-transparent text-white ring-2 ring-inset ring-white/70 hover:bg-white hover:text-ink-900 ring-offset-transparent",
  light:
    "bg-white text-ink-900 hover:bg-mist ring-offset-transparent",
};

export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
  external,
}: ButtonProps) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
