"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

import { LandingSectionHeader } from "@/components/landing/landing-section-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { ScaledPreview } from "@/components/resume/scaled-preview";
import { buttonVariants } from "@/components/ui/button";
import {
  FAMILY_LABELS,
  TEMPLATE_VARIANTS,
  type TemplateFamily,
  type TemplateId,
} from "@/lib/resume/schema";
import { sampleResumeContent } from "@/lib/resume/sample";
import { cn } from "cn";

const FAMILY_LANDING_HREF: Record<TemplateFamily, string> = {
  minimal: "/resume-templates/minimal",
  modern: "/resume-templates/modern",
  classic: "/resume-templates/traditional",
};

const SHOWCASE: {
  family: TemplateFamily;
  templateId: TemplateId;
  label: string;
  description: string;
}[] = [
  {
    family: "minimal",
    templateId: "minimal",
    label: "Minimal",
    description:
      "Clean type hierarchy with calm whitespace — ideal for ATS-friendly, content-first resumes.",
  },
  {
    family: "modern",
    templateId: "modern",
    label: "Modern",
    description:
      "Structured sidebar layouts, skill bars, and strong visual rhythm for contemporary roles.",
  },
  {
    family: "classic",
    templateId: "classic",
    label: "Classic",
    description:
      "Traditional typography and rules — polished for formal and executive applications.",
  },
];

function TemplateCard({
  family,
  templateId,
  label,
  description,
}: (typeof SHOWCASE)[number]) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.32);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const update = () => {
      const pageWidthPx = (210 / 25.4) * 96;
      setScale(Math.min(0.36, (frame.clientWidth - 16) / pageWidthPx));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg">
      <div
        ref={frameRef}
        className="relative flex min-h-[220px] items-start justify-center overflow-hidden bg-gradient-to-b from-muted/70 to-muted/30 p-4"
      >
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none">
          <ScaledPreview
            content={sampleResumeContent}
            templateId={templateId}
            scale={scale}
            decorative
          />
        </div>
        <p className="absolute bottom-3 left-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium shadow-sm ring-1 ring-border/80">
          {FAMILY_LABELS[family]} family
        </p>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-medium">{label}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Link
            href={FAMILY_LANDING_HREF[family]}
            className={cn(buttonVariants({ variant: "outline", className: "w-full" }))}
          >
            View {label.toLowerCase()} templates
          </Link>
          <Link
            href="/guest"
            className={cn(
              buttonVariants({ variant: "ghost", className: "w-full" }),
            )}
            data-analytics-event="cta_create_resume"
          >
            Start with {label.toLowerCase()}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function LandingTemplates() {
  return (
    <section id="templates" className="scroll-mt-20 border-t">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-24">
        <ScrollReveal>
          <LandingSectionHeader
            eyebrow="Free resume templates"
            title="Professional resume templates you can edit online"
            description="Preview real designs with multi-page pagination, consistent margins, and typography tuned for hiring managers and ATS workflows."
            align="center"
          />
        </ScrollReveal>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted-foreground">
          3 families · {TEMPLATE_VARIANTS.length} designs · preview multi-page
          layouts before you export
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SHOWCASE.map((item, index) => (
            <ScrollReveal key={item.family} delay={index * 60}>
              <TemplateCard {...item} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}