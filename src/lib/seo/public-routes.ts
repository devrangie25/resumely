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
  "/terms",
  "/login",
  "/register",
  "/forgot-password",
] as const;

export type IndexablePublicPath = (typeof INDEXABLE_PUBLIC_PATHS)[number];

export function isIndexablePublicPath(pathname: string): boolean {
  return INDEXABLE_PUBLIC_PATHS.includes(pathname as IndexablePublicPath);
}

const LEGAL_PAGES_REQUIRING_CONTACT = ["/privacy", "/terms"] as const;

/**
 * Paths included in sitemap.xml. Legal pages are omitted until a contact email is set.
 */
export function getIndexablePublicPathsForSitemap(): IndexablePublicPath[] {
  if (getPrivacyContactEmail()) {
    return [...INDEXABLE_PUBLIC_PATHS];
  }
  return INDEXABLE_PUBLIC_PATHS.filter(
    (path) =>
      !LEGAL_PAGES_REQUIRING_CONTACT.includes(
        path as (typeof LEGAL_PAGES_REQUIRING_CONTACT)[number],
      ),
  );
}

/** Marketing landing pages (for nav / sitemap grouping). */
export const MARKETING_LANDING_PATHS = [
  "/resume-templates",
  "/resume-templates/modern",
  "/resume-templates/minimal",
  "/resume-templates/traditional",
  "/ats-friendly-resume-templates",
] as const;