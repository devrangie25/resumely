"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";

import { GuestResumeEditor } from "@/components/editor/guest-resume-editor";
import { buttonVariants } from "@/components/ui/button";
import { getResume } from "@/lib/guest/repository";
import type { ResumeRecord } from "@/lib/resume/persistence";

export function GuestEditPage({ resumeId }: { resumeId: string }) {
  const [record, setRecord] = useState<ResumeRecord | null | undefined>(
    undefined,
  );

  useEffect(() => {
    let cancelled = false;
    void getResume(resumeId).then((row) => {
      if (!cancelled) {
        setRecord(row);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [resumeId]);

  if (record === undefined) {
    return (
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Loading resume…
      </p>
    );
  }

  if (record === null) {
    notFound();
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">
            <Link href="/guest" className="underline-offset-4 hover:underline">
              Guest dashboard
            </Link>{" "}
            / Edit
          </p>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Edit resume
          </h1>
        </div>
        <Link href="/guest" className={buttonVariants({ variant: "outline", size: "sm" })}>
          Back
        </Link>
      </div>
      <GuestResumeEditor resumeId={resumeId} initialRecord={record} />
    </>
  );
}