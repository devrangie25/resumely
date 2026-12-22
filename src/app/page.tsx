import type { Metadata } from "next";

import { LandingBenefits } from "@/components/landing/landing-benefits";
import { LandingFaq } from "@/components/landing/landing-faq";
import { LandingFeatures } from "@/components/landing/landing-features";
import { LandingFinalCta } from "@/components/landing/landing-final-cta";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingGuest } from "@/components/landing/landing-guest";
import { LandingHero } from "@/components/landing/landing-hero";
import { LandingHowItWorks } from "@/components/landing/landing-how-it-works";
import { LandingTemplates } from "@/components/landing/landing-templates";
import { PlatformStats } from "@/components/landing/platform-stats";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteHeader } from "@/components/site-header";
import { faqPageJsonLd } from "@/lib/seo/json-ld";
import { HOME_FAQ_ITEMS } from "@/lib/seo/home-faq";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Free Resume Builder – Create Professional Resumes Online | Resumely",
  description:
    "Create a professional resume online with Resumely. Choose modern, minimal, and traditional templates, customize your resume, and download it as PDF. Start for free.",
  pathname: "/",
});

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-col">
      <JsonLd data={faqPageJsonLd(HOME_FAQ_ITEMS)} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <LandingHero />
        <PlatformStats />
        <LandingFeatures />
        <LandingTemplates />
        <LandingHowItWorks />
        <LandingGuest />
        <LandingBenefits />
        <LandingFaq />
        <LandingFinalCta />
      </main>
      <LandingFooter />
    </div>
  );
}