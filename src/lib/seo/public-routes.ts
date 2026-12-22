import { getPrivacyContactEmail } from "@/lib/legal/contact";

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
  "/privacy",
  "/login",
  "/register",
  "/forgot-password",
] as const;

export type IndexablePublicPath = (typeof INDEXABLE_PUBLIC_PATHS)[number];

export function isIndexablePublicPath(pathname: string): boolean {
  return INDEXABLE_PUBLIC_PATHS.includes(pathname as IndexablePublicPath);
}

/**
 * Paths included in sitemap.xml. Privacy is omitted until a contact email is set.
 */
export function getIndexablePublicPathsForSitemap(): IndexablePublicPath[] {
  if (getPrivacyContactEmail()) {
    return [...INDEXABLE_PUBLIC_PATHS];
  }
  return INDEXABLE_PUBLIC_PATHS.filter((path) => path !== "/privacy");
}

/** Marketing landing pages (for nav / sitemap grouping). */
export const MARKETING_LANDING_PATHS = [
  "/resume-templates",
  "/resume-templates/modern",
  "/resume-templates/minimal",
  "/resume-templates/traditional",
  "/ats-friendly-resume-templates",
] as const;