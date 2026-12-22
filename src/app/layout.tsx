import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";

import { SiteAnalytics } from "@/components/analytics/site-analytics";
import { JsonLd } from "@/components/seo/json-ld";
import { ThemeFavicon } from "@/components/theme/theme-favicon";
import { ThemeScript } from "@/components/theme/theme-script";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { BRAND_ASSETS } from "@/lib/brand/assets";
import {
  organizationJsonLd,
  softwareApplicationJsonLd,
  webSiteJsonLd,
} from "@/lib/seo/json-ld";
import { getSiteUrl, SITE_NAME, SITE_TAGLINE } from "@/lib/seo/site";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
  applicationName: SITE_NAME,
  category: "business",
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  icons: {
    icon: [
      {
        url: BRAND_ASSETS.favicon.light,
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: BRAND_ASSETS.favicon.dark,
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [
      {
        url: BRAND_ASSETS.favicon.light,
        media: "(prefers-color-scheme: light)",
      },
      {
        url: BRAND_ASSETS.favicon.dark,
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <link
          rel="icon"
          href={BRAND_ASSETS.favicon.light}
          type="image/png"
          sizes="32x32"
        />
      </head>
      <body
        className="flex min-h-full flex-col"
        suppressHydrationWarning
      >
        <JsonLd
          data={[
            organizationJsonLd(),
            webSiteJsonLd(),
            softwareApplicationJsonLd(),
          ]}
        />
        <ThemeProvider>
          <ThemeFavicon />
          {children}
          <Toaster />
        </ThemeProvider>
        <SiteAnalytics />
      </body>
    </html>
  );
}
