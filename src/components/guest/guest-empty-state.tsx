"use client";

import { FileTextIcon } from "lucide-react";

import { GuestCreateResumeButton } from "@/components/guest/guest-create-resume-button";
import { ScaledPreview } from "@/components/resume/scaled-preview";
import { sampleResumeContent } from "@/lib/resume/sample";
import { FAMILY_LABELS, type TemplateFamily } from "@/lib/resume/schema";

const SHOWCASE: { family: TemplateFamily; scale: number }[] = [
  { family: "minimal", scale: 0.22 },
  { family: "modern", scale: 0.22 },
  { family: "classic", scale: 0.22 },
];

export function GuestEmptyState() {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border bg-card">
      <div className="grid gap-8 px-6 py-10 md:grid-cols-[1fr_1.1fr] md:items-center md:px-10 md:py-12">
        <div className="text-center md:text-left">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary md:mx-0">
            <FileTextIcon className="size-7" aria-hidden />
          </div>
          <h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight">
            Build your first resume
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted-foreground md:mx-0">
            Pick a template, add your experience, and download a PDF. Everything
            saves automatically on this device — no account required.
          </p>
          <GuestCreateResumeButton
            resumeCount={0}
            label="Create your first resume"
            size="lg"
            className="mx-auto mt-8 max-w-xs md:mx-0"
          />
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-center text-xs font-medium tracking-wide text-muted-foreground uppercase md:text-left">
            Template families
          </p>
          <ul className="grid grid-cols-3 gap-3 sm:gap-4">
            {SHOWCASE.map(({ family, scale }) => (
              <li key={family} className="flex flex-col items-center gap-2">
                <div className="flex w-full justify-center rounded-lg bg-muted/80 p-2 sm:p-3">
                  <ScaledPreview
                    content={sampleResumeContent}
                    templateId={family}
                    scale={scale}
                  />
                </div>
                <span className="text-xs font-medium text-foreground">
                  {FAMILY_LABELS[family]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}