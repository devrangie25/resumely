"use client";

import {
  Cloud,
  Eye,
  FileDown,
  Files,
  LayoutTemplate,
  PencilLine,
  Rows3,
  UserRound,
} from "lucide-react";

import { LandingSectionHeader } from "@/components/landing/landing-section-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { TEMPLATE_VARIANTS } from "@/lib/resume/schema";

const FEATURES = [
  {
    icon: LayoutTemplate,
    title: "Professional resume templates",
    body: `Minimal, Modern, and Classic families with ${TEMPLATE_VARIANTS.length} polished designs you can tune with colors and icons.`,
  },
  {
    icon: PencilLine,
    title: "Easy resume editor",
    body: "Guided sections for experience, education, skills, and more. Empty sections stay hidden until you add content.",
  },
  {
    icon: Eye,
    title: "Live resume preview",
    body: "See a faithful on-screen preview while you edit, including multi-page pagination before you export.",
  },
  {
    icon: FileDown,
    title: "PDF generation",
    body: "Download a text-based PDF formatted for applications — ready to attach or print.",
  },
  {
    icon: Rows3,
    title: "Smart layout and pagination",
    body: "Consistent margins, spacing, and page breaks so long resumes stay readable across pages.",
  },
  {
    icon: UserRound,
    title: "Guest mode",
    body: "Start building immediately without registration. Your drafts stay on this device until you choose to sign up.",
  },
  {
    icon: Cloud,
    title: "Automatic saving",
    body: "Guest resumes autosave locally while you edit, so you can close the tab and pick up where you left off.",
  },
  {
    icon: Files,
    title: "Resume management",
    body: "Create and organize multiple resumes in one workspace — on device as a guest or in the cloud with an account.",
  },
] as const;

export function LandingFeatures() {
  return (
    <section className="border-t bg-muted/30">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-24">
        <ScrollReveal>
          <LandingSectionHeader
            eyebrow="Product features"
            title="Everything you need to ship a resume you're proud of"
            description="From first draft to final PDF, Resumely keeps the workflow simple without sacrificing design quality."
          />
        </ScrollReveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 40}>
              <li className="group h-full">
                <div className="flex h-full flex-col rounded-2xl border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary-50 text-primary dark:bg-primary-50/10">
                    <feature.icon className="size-5" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-medium">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {feature.body}
                  </p>
                </div>
              </li>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}