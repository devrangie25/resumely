"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";
import { syncResumeFromProfile } from "@/lib/resume/actions";
import type { ResumeContent } from "@/lib/resume/schema";

type SyncProfileToResumeButtonProps = {
  resumeId: string;
  onSynced?: (content: ResumeContent) => void;
  label?: string;
  confirmLabel?: string;
} & Pick<VariantProps<typeof buttonVariants>, "variant" | "size">;

export function SyncProfileToResumeButton({
  resumeId,
  onSynced,
  label = "Sync from profile",
  confirmLabel = "Sync profile",
  variant = "outline",
  size,
}: SyncProfileToResumeButtonProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSync() {
    setPending(true);
    setError(null);

    const result = await syncResumeFromProfile(resumeId);
    if (result.error) {
      setError(result.error);
      setPending(false);
      return;
    }

    if (result.content) {
      onSynced?.(result.content);
    }
    setOpen(false);
    setPending(false);
    router.refresh();
  }

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
        disabled={pending}
      >
        {pending && !open ? "Syncing…" : label}
      </Button>

      <AlertDialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Sync profile into this resume?</AlertDialogTitle>
            <AlertDialogDescription>
              This replaces personal details (except the resume photo), summary,
              experience, education, and other profile sections with your saved
              profile. Title, template, accent color, and section visibility stay
              as they are.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {error ? (
            <p className="text-sm text-destructive">{error}</p>
          ) : null}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={pending}
              onClick={(event) => {
                event.preventDefault();
                void handleSync();
              }}
            >
              {pending ? "Syncing…" : confirmLabel}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}