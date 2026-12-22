"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

import { BRAND_ASSETS } from "@/lib/brand/assets";

function resolveIconHref(resolvedTheme: string | undefined, systemDark: boolean): string {
  if (resolvedTheme === "dark") return BRAND_ASSETS.favicon.dark;
  if (resolvedTheme === "light") return BRAND_ASSETS.favicon.light;
  return systemDark ? BRAND_ASSETS.favicon.dark : BRAND_ASSETS.favicon.light;
}

export function ThemeFavicon() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const href = resolveIconHref(resolvedTheme, media.matches);
      for (const link of document.querySelectorAll<HTMLLinkElement>(
        'link[rel="icon"], link[rel="shortcut icon"]',
      )) {
        if (link.media && link.media.includes("prefers-color-scheme")) continue;
        link.href = href;
      }
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [resolvedTheme]);

  return null;
}