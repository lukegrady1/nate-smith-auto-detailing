import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 * - `output: "export"` emits a fully static site into `out/`.
 * - GitHub Pages can't run Next's image optimizer, so images are unoptimized.
 * - Project pages are served under `/<repo>`, so basePath/assetPrefix come from
 *   NEXT_PUBLIC_BASE_PATH (set in the deploy workflow). Empty locally.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
