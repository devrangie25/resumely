"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Download,
  LayoutTemplate,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { animate } from "animejs";

import { HeroResumeDemo } from "@/components/landing/hero-resume-demo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

const BENEFITS = [
  { icon: UserRound, text: "No account required to start" },
  { icon: LayoutTemplate, text: "Professionally designed templates" },
  { icon: Sparkles, text: "Easy customization" },
  { icon: Download, text: "Downloadable PDF resumes" },
] as const;

export function LandingHero() {
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = copyRef.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const items = node.querySelectorAll("[data-hero-item]");
    animate(items, {
      translateY: [14, 0],
      delay: (_, index) => 80 + (index ?? 0) * 70,
      duration: 650,
      ease: "out(3)",
    });
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,var(--primary-100),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,color-mix(in_srgb,var(--primary-500)_22%,transparent),transparent)]"
        aria-hidden
      />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:py-24">
        <div ref={copyRef}>
          <p
            data-hero-item
            className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-50/80 px-3 py-1 text-xs font-medium text-primary dark:bg-primary-50/10"
          >
            <Sparkles className="size-3.5" aria-hidden />
            Free online resume builder
          </p>
          <h1
            data-hero-item
            className="mt-5 max-w-xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
          >
            Build a professional resume online — free
          </h1>
          <p
            data-hero-item
            className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
          >
            Resumely is a resume creator with modern, minimal, and traditional
            templates. Customize your CV, preview every page, and download a PDF
            — no account required to start.
          </p>
          <div
            data-hero-item
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/guest"
              className={buttonVariants({ size: "lg" })}
              data-analytics-event="cta_create_resume"
            >
              Create your resume — it&apos;s free
            </Link>
            <Link
              href="/resume-templates"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Browse free resume templates
            </Link>
          </div>
          <ul
            data-hero-item
            className="mt-8 grid gap-2.5 sm:grid-cols-2"
          >
            {BENEFITS.map((item) => (
              <li
                key={item.text}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden
                />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div
          data-hero-item
          className={cn("min-w-0")}
        >
          <HeroResumeDemo />
        </div>
      </div>
    </section>
  );
}