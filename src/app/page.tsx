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
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Resumely — Free Resume Builder with PDF Export",
  description:
    "Create a professional resume with modern templates, live preview, and PDF download. Start free in guest mode — no account required.",
  openGraph: {
    title: "Resumely — Your experience deserves a better resume",
    description:
      "Build, customize, and download a professional resume for free. Guest mode available — no signup required.",
  },
};

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-col">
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