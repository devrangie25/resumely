/**
 * Indexable marketing and auth entry URLs (paths only, no origin).
 * Excludes guest editor sessions, app dashboards, and dynamic resume routes.
 */
export const INDEXABLE_PUBLIC_PATHS = [
  "/",
  "/resume-templates",
  "/resume-templates/modern",
  "/resume-templates/minimal",
  "/resume-templates/traditional",
  "/ats-friendly-resume-templates",
  "/login",
  "/register",
  "/forgot-password",
] as const;

export type IndexablePublicPath = (typeof INDEXABLE_PUBLIC_PATHS)[number];

export function isIndexablePublicPath(pathname: string): boolean {
  return INDEXABLE_PUBLIC_PATHS.includes(pathname as IndexablePublicPath);
}

/** Marketing landing pages (for nav / sitemap grouping). */
export const MARKETING_LANDING_PATHS = [
  "/resume-templates",
  "/resume-templates/modern",
  "/resume-templates/minimal",
  "/resume-templates/traditional",
  "/ats-friendly-resume-templates",
] as const;