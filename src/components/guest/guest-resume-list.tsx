"use client";

import { GuestResumeCard } from "@/components/guest/guest-resume-card";
import type { ResumeRecord } from "@/lib/resume/persistence";

export function GuestResumeList({
  resumes,
  onChange,
}: {
  resumes: ResumeRecord[];
  onChange?: () => void;
}) {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {resumes.map((resume) => (
        <li key={resume.id} className="min-h-0">
          <GuestResumeCard resume={resume} onChange={onChange} />
        </li>
      ))}
    </ul>
  );
}