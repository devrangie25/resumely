import type { Metadata } from "next";

import { MarketingPageShell } from "@/components/landing/marketing-page-shell";
import { TemplateLandingBody } from "@/components/landing/template-landing-body";
import { JsonLd } from "@/components/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { getTemplateLandingContent } from "@/lib/seo/template-landing";

const content = getTemplateLandingContent("traditional");

export const metadata: Metadata = buildPageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  pathname: content.pathname,
});

export default function TraditionalResumeTemplatesPage() {
  return (
    <MarketingPageShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resume templates", path: "/resume-templates" },
          { name: "Traditional", path: content.pathname },
        ])}
      />
      <TemplateLandingBody content={content} />
    </MarketingPageShell>
  );
}