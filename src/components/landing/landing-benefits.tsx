"use client";

import { Gauge, HeartHandshake, Palette, Timer } from "lucide-react";

import { LandingSectionHeader } from "@/components/landing/landing-section-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";

const BENEFITS = [
  {
    icon: Timer,
    title: "Faster than wrestling with Word",
    body: "Structured sections and templates mean less formatting busywork and more time tailoring your story.",
  },
  {
    icon: Palette,
    title: "Design without a designer",
    body: "Pick a vetted layout, adjust colors and icons, and let Resumely handle spacing and pagination.",
  },
  {
    icon: Gauge,
    title: "Preview before you commit",
    body: "See multi-page output on screen so you know exactly what recruiters will read.",
  },
  {
    icon: HeartHandshake,
    title: "Accessible to everyone",
    body: "Free to use, guest-friendly, and built for students, career changers, and experienced applicants alike.",
  },
] as const;

export function LandingBenefits() {
  return (
    <section className="border-t bg-muted/30">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-24">
        <ScrollReveal>
          <LandingSectionHeader
            eyebrow="Benefits"
            title="Resume creation that feels approachable — not overwhelming"
            align="center"
          />
        </ScrollReveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {BENEFITS.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 60}>
              <article className="flex gap-4 rounded-2xl border bg-card p-6 shadow-sm">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary dark:bg-primary-50/10">
                  <item.icon className="size-5" aria-hidden />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-medium">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}