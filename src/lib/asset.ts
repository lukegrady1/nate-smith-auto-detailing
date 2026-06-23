/**
 * Prefix a root-relative asset path with the deployment base path.
 *
 * GitHub Pages serves project sites under `/<repo>`. Next's <Image> applies
 * basePath to optimized images and to <Link>/_next assets, but NOT to the `src`
 * of *unoptimized* images — so we prefix those paths ourselves.
 *
 * NEXT_PUBLIC_BASE_PATH is inlined at build time (empty during local dev).
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!path.startsWith("/")) return path; // external / already-absolute
  if (basePath && path.startsWith(`${basePath}/`)) return path; // already prefixed
  return `${basePath}${path}`;
}
