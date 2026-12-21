"use client";

import { MoreHorizontalIcon, Trash2Icon, UploadIcon, DownloadIcon } from "lucide-react";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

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
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  buildExportBundle,
  deleteAllGuestData,
  importExportBundle,
} from "@/lib/guest/repository";

export function GuestStorageMenu({ onChange }: { onChange?: () => void }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<string | null>(null);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  async function handleExport() {
    setPending("export");
    try {
      const bundle = await buildExportBundle();
      const blob = new Blob([JSON.stringify(bundle, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `resumely-guest-export-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Export failed.");
    } finally {
      setPending(null);
    }
  }

  async function handleImport(file: File) {
    setPending("import");
    try {
      const text = await file.text();
      const raw = JSON.parse(text) as unknown;
      const result = await importExportBundle(raw);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Resumes imported.");
      onChange?.();
      router.refresh();
    } catch {
      toast.error("This file is not valid JSON.");
    } finally {
      setPending(null);
    }
  }

  async function handleDeleteAll() {
    setPending("delete");
    await deleteAllGuestData();
    toast.success("Guest data deleted.");
    setConfirmDeleteOpen(false);
    setPending(null);
    onChange?.();
    router.refresh();
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="outline"
              size="default"
              aria-label="More options"
              disabled={Boolean(pending)}
            />
          }
        >
          <MoreHorizontalIcon className="size-4" />
          <span className="hidden sm:inline">More options</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Storage</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => void handleExport()}>
              <DownloadIcon className="size-4" />
              Export JSON backup
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => fileRef.current?.click()}>
              <UploadIcon className="size-4" />
              Import JSON
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setConfirmDeleteOpen(true)}
          >
            <Trash2Icon className="size-4" />
            Delete all guest data
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void handleImport(file);
          event.target.value = "";
        }}
      />
      <AlertDialog open={confirmDeleteOpen} onOpenChange={setConfirmDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete all guest resumes?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes every resume and photo saved on this
              device. Export a JSON backup first if you want to keep a copy.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending === "delete"}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-white hover:bg-destructive/90"
              onClick={(event) => {
                event.preventDefault();
                void handleDeleteAll();
              }}
            >
              {pending === "delete" ? "Deleting…" : "Delete everything"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}