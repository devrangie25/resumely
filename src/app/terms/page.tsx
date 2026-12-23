import type { Metadata } from "next";
import Link from "next/link";

import { LegalDocumentBody } from "@/components/legal/legal-document-body";
import { LegalTableOfContents } from "@/components/legal/legal-table-of-contents";
import { TermsContactDetails } from "@/components/legal/terms-contact-details";
import { MarketingPageShell } from "@/components/landing/marketing-page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { isTermsOfUsePublished } from "@/lib/legal/contact";
import {
  TERMS_OF_USE_LAST_UPDATED,
  TERMS_OF_USE_SECTIONS,
  termsOfUseTocItems,
} from "@/lib/legal/terms-of-use";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Terms of Use",
    description:
      "Terms governing your use of Resumely, including accounts, guest mode, acceptable use, and content rights.",
    pathname: "/terms",
    noIndex: !isTermsOfUsePublished(),
  });
}

export default function TermsOfUsePage() {
  const tocItems = termsOfUseTocItems();

  return (
    <MarketingPageShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms" },
        ])}
      />
      <section className="border-b bg-muted/20">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-muted-foreground">Legal</p>
            <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Terms of Use
            </h1>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Rules for using Resumely&apos;s free resume builder, including
              accounts, guest mode, and your content.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Last updated: {TERMS_OF_USE_LAST_UPDATED}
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
                href="/privacy"
                className={buttonVariants({
                  variant: "ghost",
                  size: "sm",
                })}
              >
                Privacy Policy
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
              sections={TERMS_OF_USE_SECTIONS}
              contactSlot={<TermsContactDetails />}
            />
          </div>
        </div>
      </section>
    </MarketingPageShell>
  );
}