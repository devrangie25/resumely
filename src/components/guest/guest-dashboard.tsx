"use client";

import Link from "next/link";
import { HardDriveIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { GuestAccountBanner } from "@/components/guest/guest-account-banner";
import { GuestCreateResumeButton } from "@/components/guest/guest-create-resume-button";
import { GuestEmptyState } from "@/components/guest/guest-empty-state";
import { GuestResumeList } from "@/components/guest/guest-resume-list";
import { GuestRetentionNotice } from "@/components/guest/guest-retention-notice";
import { GuestStorageMenu } from "@/components/guest/guest-storage-menu";
import { buttonVariants } from "@/components/ui/button";
import { GUEST_RESUME_LIMIT } from "@/lib/guest/config";
import {
  ensureGuestSession,
  listResumes,
} from "@/lib/guest/repository";
import { getLastActiveResumeId } from "@/lib/guest/session";
import type { ResumeRecord } from "@/lib/resume/persistence";
import { cn } from "@/lib/utils";

async function fetchGuestDashboardState(): Promise<{
  resumes: ResumeRecord[];
  continueResume: ResumeRecord | null;
}> {
  await ensureGuestSession();
  const rows = await listResumes();
  const lastId = getLastActiveResumeId();
  const continueResume = lastId
    ? (rows.find((row) => row.id === lastId) ?? null)
    : null;
  return { resumes: rows, continueResume };
}

function DashboardSkeleton() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Loading">
      <div className="h-20 animate-pulse rounded-xl bg-muted" />
      <div className="h-10 w-48 animate-pulse rounded-md bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <div key={key} className="h-72 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    </div>
  );
}

export function GuestDashboard() {
  const [resumes, setResumes] = useState<ResumeRecord[] | null>(null);
  const [continueResume, setContinueResume] = useState<ResumeRecord | null>(
    null,
  );

  const reload = useCallback(() => {
    void fetchGuestDashboardState().then(({ resumes: rows, continueResume: last }) => {
      setResumes(rows);
      setContinueResume(last);
    });
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => reload(), 0);
    return () => window.clearTimeout(timeout);
  }, [reload]);

  if (resumes === null) {
    return <DashboardSkeleton />;
  }

  const showContinue =
    continueResume && resumes.some((r) => r.id === continueResume.id);

  return (
    <div className="grid gap-8 pb-4">
      <GuestAccountBanner />

      <header className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl space-y-2">
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            My Resumes
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            Create, edit, and export professional resumes. Your work is saved
            automatically while you browse as a guest.
          </p>
          <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5">
              <HardDriveIcon className="size-3.5" aria-hidden />
              Saved on this device
            </span>
            <span aria-hidden>·</span>
            <span>
              {resumes.length} of {GUEST_RESUME_LIMIT} resumes
            </span>
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
          <GuestStorageMenu onChange={reload} />
          <GuestCreateResumeButton
            resumeCount={resumes.length}
            showLimitHint
            className="min-w-[10.5rem]"
          />
        </div>
      </header>

      {showContinue ? (
        <div
          className={cn(
            "flex flex-col gap-3 rounded-lg border bg-muted/40 px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
          )}
        >
          <p className="text-sm">
            <span className="font-medium">Continue where you left off</span>
            <span className="text-muted-foreground">
              {" "}
              — {continueResume.title}
            </span>
          </p>
          <Link
            href={`/guest/resumes/${continueResume.id}/edit`}
            className={buttonVariants({ size: "sm", variant: "secondary" })}
          >
            Continue editing
          </Link>
        </div>
      ) : null}

      {resumes.length === 0 ? (
        <GuestEmptyState />
      ) : (
        <GuestResumeList resumes={resumes} onChange={reload} />
      )}

      <GuestRetentionNotice />
    </div>
  );
}