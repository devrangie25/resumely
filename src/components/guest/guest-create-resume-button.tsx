"use client";

import { PlusIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { GUEST_RESUME_LIMIT } from "@/lib/guest/config";
import { createResume } from "@/lib/guest/repository";
import { cn } from "@/lib/utils";

export function GuestCreateResumeButton({
  resumeCount,
  label = "Create resume",
  size = "default",
  className,
  showLimitHint = false,
}: {
  resumeCount: number;
  label?: string;
  size?: "default" | "sm" | "lg";
  className?: string;
  showLimitHint?: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const atLimit = resumeCount >= GUEST_RESUME_LIMIT;

  async function handleCreate() {
    if (atLimit) {
      return;
    }
    setPending(true);
    setError(null);
    const result = await createResume();
    setPending(false);
    if (result.error || !result.record) {
      setError(result.error ?? "Unable to create resume.");
      return;
    }
    router.push(`/guest/resumes/${result.record.id}/edit`);
  }

  return (
    <div className={cn("grid gap-1.5", className)}>
      <Button
        type="button"
        size={size}
        onClick={() => void handleCreate()}
        disabled={pending || atLimit}
      >
        <PlusIcon className="size-4" />
        {pending ? "Creating…" : label}
      </Button>
      {showLimitHint && atLimit ? (
        <p className="text-sm text-muted-foreground">
          Up to {GUEST_RESUME_LIMIT} resumes on this device. Delete one to add
          another.
        </p>
      ) : null}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}