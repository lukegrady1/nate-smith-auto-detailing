/**
 * Inline two-tone line/solid icons (brand palette only).
 * Service icons share a 0 0 100 100 viewBox; socials use 0 0 24 24.
 * All use `currentColor` so color is driven by Tailwind text-* classes.
 */
import type { ServiceIcon } from "@/lib/content";

const SERVICE_PATHS: Record<ServiceIcon, string> = {
  car: "M12 62 L20 44 Q23 38 31 38 L62 38 Q70 38 75 44 L86 58 L90 60 Q92 61 92 64 L92 70 L80 70 A7 7 0 0 0 66 70 L40 70 A7 7 0 0 0 26 70 L12 70 Z M30 46 L44 46 L44 54 L24 54 Z M50 46 L60 46 L70 54 L50 54 Z",
  boat: "M14 58 L86 58 L74 76 L26 76 Z M48 18 L48 54 L20 54 Z M52 30 L78 50 L52 50 Z",
  shield:
    "M50 14 L82 26 L82 50 Q82 74 50 88 Q18 74 18 50 L18 26 Z M40 52 L47 60 L64 40",
  droplet:
    "M50 16 Q72 44 72 60 A22 22 0 0 1 28 60 Q28 44 50 16 Z M42 56 A8 8 0 0 0 50 64",
  window:
    "M20 24 L80 24 Q84 24 84 28 L84 72 Q84 76 80 76 L20 76 Q16 76 16 72 L16 28 Q16 24 20 24 Z M22 30 L50 30 L22 58 Z",
  buffer:
    "M50 30 A22 22 0 1 0 50 74 A22 22 0 0 0 50 30 Z M50 42 A10 10 0 1 1 50 62 A10 10 0 0 1 50 42 Z M66 26 L82 14 L88 20 L74 36 Z",
  seat: "M30 24 Q30 18 38 18 L46 18 Q52 18 52 26 L52 50 L72 50 Q78 50 78 58 L78 78 L66 78 L66 62 L30 62 Z M38 30 L46 30 L46 50 L38 50 Z",
};

interface IconProps {
  name: ServiceIcon;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={SERVICE_PATHS[name]} />
    </svg>
  );
}

type SocialName = "facebook" | "instagram" | "youtube";

const SOCIAL_PATHS: Record<SocialName, string> = {
  facebook:
    "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z",
  instagram:
    "M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.26 2.2.43.6.22 1 .48 1.4.9.43.42.69.83.9 1.4.18.45.38 1.06.44 2.27.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.26 1.8-.43 2.2-.22.6-.48 1-.9 1.4-.42.43-.83.69-1.4.9-.45.18-1.06.38-2.27.44-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.26-2.2-.43-.6-.22-1-.48-1.4-.9a3.8 3.8 0 0 1-.9-1.4c-.18-.45-.38-1.06-.44-2.27C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.26-1.8.43-2.2.22-.6.48-1 .9-1.4.42-.43.83-.69 1.4-.9.45-.18 1.06-.38 2.27-.44C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.07-1.1.05-1.7.24-2.1.4-.5.2-.9.44-1.3.84-.4.4-.64.8-.84 1.3-.16.4-.35 1-.4 2.1C2.6 9.9 2.6 10.3 2.6 12s0 2.1.07 3.3c.05 1.1.24 1.7.4 2.1.2.5.44.9.84 1.3.4.4.8.64 1.3.84.4.16 1 .35 2.1.4 1.2.06 1.6.07 4.7.07s3.5 0 4.7-.07c1.1-.05 1.7-.24 2.1-.4.5-.2.9-.44 1.3-.84.4-.4.64-.8.84-1.3.16-.4.35-1 .4-2.1.06-1.2.07-1.6.07-3.3s0-2.1-.07-3.3c-.05-1.1-.24-1.7-.4-2.1a3.5 3.5 0 0 0-.84-1.3 3.5 3.5 0 0 0-1.3-.84c-.4-.16-1-.35-2.1-.4C15.5 4 15.1 4 12 4Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.1-3.3a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z",
  youtube:
    "M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z",
};

interface SocialIconProps {
  name: SocialName;
  className?: string;
}

export function SocialIcon({ name, className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={SOCIAL_PATHS[name]} />
    </svg>
  );
}
