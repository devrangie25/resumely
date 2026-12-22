"use client";

import Link from "next/link";
import { HardDrive, Laptop, RefreshCcw, Shield } from "lucide-react";

import { LandingSectionHeader } from "@/components/landing/landing-section-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { buttonVariants } from "@/components/ui/button";
import { GUEST_RESUME_LIMIT, GUEST_TTL_DAYS } from "@/lib/guest/config";

const GUEST_POINTS = [
  {
    icon: Laptop,
    title: "Create immediately",
    body: "Open the guest workspace and add a resume without signing up.",
  },
  {
    icon: HardDrive,
    title: "Saved on this device",
    body: "Drafts autosave locally in your browser so you can return later on the same computer.",
  },
  {
    icon: RefreshCcw,
    title: "Keep editing",
    body: `Store up to ${GUEST_RESUME_LIMIT} guest resumes with ${GUEST_TTL_DAYS}-day activity retention on this device.`,
  },
  {
    icon: Shield,
    title: "Download PDFs",
    body: "Preview and export PDFs from guest mode — no account required.",
  },
] as const;

export function LandingGuest() {
  return (
    <section className="border-t">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <ScrollReveal>
            <LandingSectionHeader
              eyebrow="Guest-first"
              title="Start building your resume. No account required."
              description="Try the full editor, preview, and PDF download flow before you decide to create an account."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {GUEST_POINTS.map((item) => (
                <li key={item.title} className="flex gap-3 rounded-xl border bg-card p-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary dark:bg-primary-50/10">
                    <item.icon className="size-4" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-medium">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <aside className="rounded-2xl border bg-gradient-to-br from-primary-50/80 via-card to-card p-6 shadow-sm dark:from-primary-50/10">
              <p className="text-sm font-medium text-primary">
                Optional cloud backup
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight">
                Create an account to store your resume in the cloud
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Registration is free and unlocks synced access across devices,
                cloud backup, and email delivery when configured — without
                changing how the editor works.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/guest" className={buttonVariants()}>
                  Build as guest
                </Link>
                <Link
                  href="/register"
                  className={buttonVariants({ variant: "outline" })}
                >
                  Create free account
                </Link>
              </div>
            </aside>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}