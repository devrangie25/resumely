import type { MetadataRoute } from "next";

import { BRAND_ASSETS } from "@/lib/brand/assets";
import { SITE_NAME } from "@/lib/seo/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: "Free online resume builder with professional templates and PDF export.",
    start_url: "/",
    display: "standalone",
    background_color: "#f9fafb",
    theme_color: "#7c3aed",
    icons: [
      {
        src: BRAND_ASSETS.favicon.light,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: BRAND_ASSETS.favicon.dark,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}