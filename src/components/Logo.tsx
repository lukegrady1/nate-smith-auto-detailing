/**
 * Brand logo (public/logo.png). The artwork is solid black on transparent, so
 * on dark backgrounds we invert it to white via a CSS filter (`tone="light"`).
 */
import Link from "next/link";
import Image from "next/image";
import { business } from "@/lib/content";
import { asset } from "@/lib/asset";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
  /** Rendered height in px (width scales with the 1032×624 aspect ratio) */
  height?: number;
}

export default function Logo({
  tone = "dark",
  className = "",
  height = 44,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${business.name} — home`}
      className={`inline-flex items-center transition-transform hover:-translate-y-0.5 ${className}`}
    >
      <Image
        src={asset("/logo.png")}
        alt={business.name}
        width={1032}
        height={624}
        priority
        style={{ height, width: "auto" }}
        className={tone === "light" ? "[filter:invert(1)_brightness(2)]" : ""}
      />
    </Link>
  );
}
