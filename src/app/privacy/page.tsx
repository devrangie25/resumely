import type { Metadata } from "next";
import Link from "next/link";

import { LegalDocumentBody } from "@/components/legal/legal-document-body";
import { LegalTableOfContents } from "@/components/legal/legal-table-of-contents";
import { PrivacyContactDetails } from "@/components/legal/privacy-contact-details";
import { MarketingPageShell } from "@/components/landing/marketing-page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonVariants } from "@/components/ui/button";
import {
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SECTIONS,
  privacyPolicyTocItems,
} from "@/lib/legal/privacy-policy";
import { isPrivacyPolicyPublished } from "@/lib/legal/contact";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Privacy Policy",
    description:
      "How Resumely collects, uses, stores, and protects your account, profile, and resume data.",
    pathname: "/privacy",
    noIndex: !isPrivacyPolicyPublished(),
  });
}

export default function PrivacyPolicyPage() {
  const tocItems = privacyPolicyTocItems();

  return (
    <MarketingPageShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <section className="border-b bg-muted/20">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-muted-foreground">Legal</p>
            <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              How we handle personal information and resume data in Resumely.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Last updated: {PRIVACY_POLICY_LAST_UPDATED}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                })}
              >
                Back to home
              </Link>
              <Link
                href="/terms"
                className={buttonVariants({
                  variant: "ghost",
                  size: "sm",
                })}
              >
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:block">
            <div className="sticky top-20">
              <LegalTableOfContents items={tocItems} />
            </div>
          </aside>
          <div className="min-w-0">
            <div className="mb-8 lg:hidden">
              <LegalTableOfContents items={tocItems} collapsible />
            </div>
            <LegalDocumentBody
              sections={PRIVACY_POLICY_SECTIONS}
              contactSlot={<PrivacyContactDetails />}
            />
          </div>
        </div>
      </section>
    </MarketingPageShell>
  );
}