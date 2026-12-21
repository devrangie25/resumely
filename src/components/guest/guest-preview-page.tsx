"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";

import { GuestAccountBanner } from "@/components/guest/guest-account-banner";
import { DownloadPdfButton } from "@/components/pdf/download-pdf-button";
import { PreviewStage } from "@/components/resume/preview-stage";
import { buttonVariants } from "@/components/ui/button";
import {
  getResumeWithResolvedPhotos,
  recordGuestPreviewActivity,
} from "@/lib/guest/repository";
import { isTemplateId, type ResumeContent, type TemplateId } from "@/lib/resume/schema";

export function GuestPreviewPage({ resumeId }: { resumeId: string }) {
  const [state, setState] = useState<
    | { status: "loading" }
    | {
        status: "ready";
        title: string;
        templateId: TemplateId;
        content: ResumeContent;
      }
    | { status: "missing" }
  >({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    void getResumeWithResolvedPhotos(resumeId).then((record) => {
      if (cancelled) {
        return;
      }
      if (!record) {
        setState({ status: "missing" });
        return;
      }
      recordGuestPreviewActivity(resumeId);
      const templateId: TemplateId = isTemplateId(record.templateId)
        ? record.templateId
        : "classic";
      setState({
        status: "ready",
        title: record.title,
        templateId,
        content: record.content,
      });
    });
    return () => {
      cancelled = true;
    };
  }, [resumeId]);

  if (state.status === "loading") {
    return (
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Loading preview…
      </p>
    );
  }

  if (state.status === "missing") {
    notFound();
  }

  return (
    <div className="-mx-4 -mb-8 flex min-h-full flex-col bg-muted">
      <div className="sticky top-14 z-20 border-b bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-3 py-3 sm:px-4">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground sm:text-sm">
              <Link href="/guest" className="underline-offset-4 hover:underline">
                Guest dashboard
              </Link>{" "}
              / Preview
            </p>
            <h1 className="truncate font-heading text-lg font-semibold">
              {state.title}
            </h1>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href={`/guest/resumes/${resumeId}/edit`}
              className={buttonVariants({ variant: "outline" })}
            >
              Edit
            </Link>
            <DownloadPdfButton
              content={state.content}
              templateId={state.templateId}
              title={state.title}
              onDownloadStart={() => recordGuestPreviewActivity(resumeId)}
            />
          </div>
        </div>
      </div>
      <div className="px-4 py-6">
        <GuestAccountBanner variant="compact" className="mx-auto mb-6 max-w-5xl" />
        <PreviewStage content={state.content} templateId={state.templateId} />
      </div>
    </div>
  );
}