/**
 * Thin wrapper around next/image.
 * SVG placeholders are served unoptimized (the optimizer skips SVG); when the
 * client swaps in real JPG/WEBP photos they're optimized automatically.
 */
import Image, { type ImageProps } from "next/image";
import { asset } from "@/lib/asset";

export default function Img({ alt = "", src, ...props }: ImageProps) {
  // Prefix string srcs with the deploy base path (unoptimized images need this).
  const finalSrc = typeof src === "string" ? asset(src) : src;
  const isSvg = typeof src === "string" && src.endsWith(".svg");
  return (
    <Image
      {...props}
      src={finalSrc}
      alt={alt}
      unoptimized={isSvg ? true : props.unoptimized}
    />
  );
}
