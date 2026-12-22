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
import { deleteAllGuestData } from "@/lib/guest/repository";
import { migrateGuestResumesToAccount } from "@/lib/guest/migrate-client";

export function GuestMigrationDialog({
  open,
  resumeCount,
  onOpenChange,
}: {
  open: boolean;
  resumeCount: number;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [pending, setPending] = useState<"import" | "discard" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleImport() {
    setPending("import");
    setError(null);
    const result = await migrateGuestResumesToAccount();
    setPending(null);
    if (result.error) {
      setError(result.error);
      return;
    }
    onOpenChange(false);
    router.refresh();
  }

  async function handleDiscard() {
    setPending("discard");
    await deleteAllGuestData();
    setPending(null);
    onOpenChange(false);
    router.refresh();
  }

  if (resumeCount === 0) {
    return null;
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="w-[calc(100%-2rem)] !max-w-lg">
        <AlertDialogHeader className="w-full min-w-0 place-items-start text-left">
          <AlertDialogTitle>Import local resumes?</AlertDialogTitle>
          <AlertDialogDescription className="min-w-0 text-pretty">
            We found {resumeCount} resume
            {resumeCount === 1 ? "" : "s"} saved on this device as a guest. Import
            them into your account for cloud storage, or discard the local copies.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <AlertDialogFooter className="flex-col-reverse items-stretch gap-2 sm:flex-row sm:flex-wrap sm:justify-end sm:items-center [&_button]:w-full sm:[&_button]:w-auto">
          <AlertDialogCancel
            className="sm:mr-auto"
            disabled={Boolean(pending)}
          >
            Decide later
          </AlertDialogCancel>
          <AlertDialogAction
            className="bg-destructive text-white hover:bg-destructive/90"
            onClick={(event) => {
              event.preventDefault();
              void handleDiscard();
            }}
          >
            {pending === "discard" ? "Discarding..." : "Discard local data"}
          </AlertDialogAction>
          <AlertDialogAction
            onClick={(event) => {
              event.preventDefault();
              void handleImport();
            }}
          >
            {pending === "import" ? "Importing..." : `Import ${resumeCount} resume${resumeCount === 1 ? "" : "s"}`}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
