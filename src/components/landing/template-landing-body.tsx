import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { LandingSectionHeader } from "@/components/landing/landing-section-header";
import { TemplateLandingPreview } from "@/components/landing/template-landing-preview";
import { buttonVariants } from "@/components/ui/button";
import type { TemplateLandingContent } from "@/lib/seo/template-landing";
import {
  FAMILY_LABELS,
  TEMPLATE_VARIANTS,
  variantsForFamily,
} from "@/lib/resume/schema";
import { cn } from "cn";

const FAMILY_LINKS = [
  { href: "/resume-templates/modern", label: "Modern resume templates" },
  { href: "/resume-templates/minimal", label: "Minimal resume templates" },
  {
    href: "/resume-templates/traditional",
    label: "Traditional resume templates",
  },
  {
    href: "/ats-friendly-resume-templates",
    label: "ATS-friendly resume templates",
  },
] as const;

type TemplateLandingBodyProps = {
  content: TemplateLandingContent;
};

export function TemplateLandingBody({ content }: TemplateLandingBodyProps) {
  const familyVariants = content.family
    ? variantsForFamily(content.family)
    : null;

  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,var(--primary-100),transparent)]"
          aria-hidden
        />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm font-medium tracking-wide text-primary uppercase">
              {content.slug === "hub"
                ? "Resume templates"
                : content.slug === "ats"
                  ? "ATS-friendly layouts"
                  : "Template family"}
            </p>
            <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {content.h1}
            </h1>
            <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
              {content.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/guest"
                className={buttonVariants({ size: "lg" })}
                data-analytics-event="cta_create_resume"
              >
                Create your resume — free
              </Link>
              <Link
                href="/resume-templates"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                All templates
              </Link>
            </div>
            <ul className="mt-8 space-y-2.5">
              {content.highlights.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <TemplateLandingPreview templateId={content.showcaseTemplateId} />
        </div>
      </section>

      {familyVariants ? (
        <section className="border-b bg-muted/25">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-20">
            <LandingSectionHeader
              eyebrow={`${FAMILY_LABELS[content.family!]} family`}
              title={`Designs in the ${FAMILY_LABELS[content.family!]} collection`}
              description="Each variant shares your content — switch designs in the editor without starting over."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {familyVariants.map((variant) => (
                <li
                  key={variant.id}
                  className="rounded-xl border bg-card p-4 shadow-sm"
                >
                  <h3 className="font-heading text-base font-medium">
                    {variant.label}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {variant.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {content.slug === "hub" ? (
        <section className="border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-20">
            <LandingSectionHeader
              eyebrow="Browse by style"
              title="Find the right resume template for your career story"
              description="Explore focused landing pages for modern, minimal, traditional, and ATS-friendly layouts."
              align="center"
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {FAMILY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "flex h-full flex-col rounded-xl border bg-card p-5 text-base font-medium shadow-sm transition-colors hover:border-primary/30 hover:bg-muted/30",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">
              {TEMPLATE_VARIANTS.length} total template variants across Classic,
              Modern, and Minimal families — all available in the free resume
              builder.
            </p>
          </div>
        </section>
      ) : null}

      {content.slug === "ats" ? (
        <section className="border-b bg-muted/30">
          <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:py-20">
            <LandingSectionHeader
              eyebrow="ATS tips"
              title="How to keep your resume ATS-readable"
              align="center"
            />
            <ul className="mt-8 space-y-4 text-sm leading-7 text-muted-foreground">
              <li>
                <strong className="font-medium text-foreground">
                  Use conventional headings.
                </strong>{" "}
                Stick to Experience, Education, and Skills so parsers map your
                sections correctly.
              </li>
              <li>
                <strong className="font-medium text-foreground">
                  Avoid image-only PDFs.
                </strong>{" "}
                Resumely exports text-based PDFs from your structured content.
              </li>
              <li>
                <strong className="font-medium text-foreground">
                  Start with Classic or Minimal.
                </strong>{" "}
                Simpler layouts reduce parsing surprises compared to heavy
                graphics.
              </li>
              <li>
                <strong className="font-medium text-foreground">
                  Preview before you apply.
                </strong>{" "}
                Check pagination and spacing on multiple pages in the builder.
              </li>
            </ul>
          </div>
        </section>
      ) : null}

      <section className="bg-muted/20">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-16 text-center sm:py-20">
          <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            Ready to build your resume online?
          </h2>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Start in guest mode with no registration, or create a free account to
            save resumes in the cloud.
          </p>
          <Link
            href="/guest"
            className={buttonVariants({ size: "lg" })}
            data-analytics-event="cta_create_resume"
          >
            Start free resume builder
          </Link>
        </div>
      </section>
    </>
  );
}