import type { Metadata } from "next";

import { DEFAULT_OG_IMAGE_PATH, getSiteUrl, SITE_NAME } from "@/lib/seo/site";

type PageSeoInput = {
  title: string;
  description: string;
  /** Pathname starting with `/` (used for canonical and OG url). */
  pathname: string;
  /** When true, emits `robots: { index: false }`. */
  noIndex?: boolean;
};

function absoluteUrl(pathname: string): string {
  const base = getSiteUrl();
  if (pathname === "/") return base;
  return `${base}${pathname}`;
}

export function buildPageMetadata(input: PageSeoInput): Metadata {
  const canonical = absoluteUrl(input.pathname);
  const ogImage = absoluteUrl(DEFAULT_OG_IMAGE_PATH);

  const title =
    input.pathname === "/"
      ? input.title
      : { absolute: input.title, default: SITE_NAME };

  return {
    title,
    description: input.description,
    alternates: {
      canonical,
    },
    robots: input.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title: input.title,
      description: input.description,
      url: canonical,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — free professional resume builder`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [ogImage],
    },
  };
}

/** Shared robots noindex metadata for authenticated or private app surfaces. */
export const privateAppMetadata: Metadata = {
  robots: { index: false, follow: false },
};