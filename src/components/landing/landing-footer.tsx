import Link from "next/link";

import { ScrollReveal } from "@/components/landing/scroll-reveal";

const linkClassName =
  "inline-block rounded-sm py-1 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const brandLinkClassName =
  "inline-block rounded-sm font-heading text-lg font-semibold tracking-tight text-primary transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

type FooterLink = {
  href: string;
  label: string;
  analyticsEvent?: string;
};

const PRODUCT_LINKS: FooterLink[] = [
  { href: "/guest", label: "Resume builder", analyticsEvent: "cta_guest" },
  { href: "/resume-templates", label: "Resume templates" },
  { href: "/ats-friendly-resume-templates", label: "ATS-friendly templates" },
];

const RESOURCE_LINKS: FooterLink[] = [
  { href: "/#faq", label: "FAQ" },
  { href: "/#templates", label: "Browse templates" },
  { href: "/privacy", label: "Privacy Policy" },
];

const ACCOUNT_LINKS: FooterLink[] = [
  { href: "/register", label: "Create account", analyticsEvent: "cta_register" },
  { href: "/login", label: "Sign in" },
];

function FooterNavColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <nav aria-label={`Footer: ${title}`} className="min-w-0">
      <p className="text-sm font-medium text-foreground">{title}</p>
      <ul className="mt-4 space-y-1">
        {links.map((item) => (
          <li key={`${title}-${item.href}-${item.label}`}>
            <Link
              href={item.href}
              className={linkClassName}
              {...(item.analyticsEvent
                ? { "data-analytics-event": item.analyticsEvent }
                : {})}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function LandingFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <ScrollReveal>
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 sm:col-span-2 lg:col-span-5">
              <Link href="/" className={brandLinkClassName}>
                Resumely
              </Link>
              <p className="mt-3 font-heading text-sm font-medium leading-snug text-foreground sm:text-base">
                Build a professional resume. Create better opportunities.
              </p>
              <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                Resumely is a free resume builder for job seekers, graduates, and
                career changers. Pick a template, edit online, preview your layout,
                and download a PDF — no subscription required.
              </p>
            </div>
            <div className="grid gap-10 sm:col-span-2 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
              <FooterNavColumn title="Product" links={PRODUCT_LINKS} />
              <FooterNavColumn title="Resources" links={RESOURCE_LINKS} />
              <FooterNavColumn title="Account" links={ACCOUNT_LINKS} />
            </div>
          </div>
          <div className="mt-12 border-t border-border/80 pt-8">
            <p className="text-sm text-muted-foreground">
              © {year} Resumely. All rights reserved.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}