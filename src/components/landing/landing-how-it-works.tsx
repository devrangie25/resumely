"use client";

import { LandingSectionHeader } from "@/components/landing/landing-section-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";

const STEPS = [
  {
    step: "01",
    title: "Choose your template",
    body: "Select a professional resume design from Classic, Modern, or Minimal families — then customize colors and icons.",
  },
  {
    step: "02",
    title: "Build your resume",
    body: "Enter your experience, education, skills, and supporting sections with guided editing and a live preview.",
  },
  {
    step: "03",
    title: "Download and apply",
    body: "Preview the paginated layout, then download your finished PDF when you're ready to submit applications.",
  },
] as const;

export function LandingHowItWorks() {
  return (
    <section className="border-t bg-muted/25">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-24">
        <ScrollReveal>
          <LandingSectionHeader
            eyebrow="How it works"
            title="Three steps from blank page to application-ready"
            align="center"
          />
        </ScrollReveal>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
          <span
            aria-hidden
            className="pointer-events-none absolute top-12 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block"
          />
          {STEPS.map((item, index) => (
            <ScrollReveal key={item.step} delay={index * 80}>
              <li className="relative list-none">
                <div className="relative rounded-2xl border bg-card p-6 shadow-sm">
                  <span className="font-heading text-4xl font-semibold tracking-tight text-primary/25">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-medium">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}