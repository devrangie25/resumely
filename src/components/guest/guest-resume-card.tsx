"use client";

import { formatDistanceToNow } from "date-fns";
import {
  CheckCircle2Icon,
  CopyIcon,
  DownloadIcon,
  MoreVerticalIcon,
  PencilIcon,
  Trash2Icon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { generateResumePdfBlob, safeResumeFilename } from "@/components/pdf/generate-resume-pdf";
import { ResumeCardThumbnail } from "@/components/resume/resume-card-thumbnail";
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
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  deleteResume,
  duplicateResume,
  getResumeWithResolvedPhotos,
  recordGuestPreviewActivity,
  updateResume,
} from "@/lib/guest/repository";
import type { ResumeRecord } from "@/lib/resume/persistence";
import {
  getTemplateDisplayLabel,
  isTemplateId,
  type ResumeContent,
  type TemplateId,
} from "@/lib/resume/schema";

export function GuestResumeCard({
  resume,
  onChange,
}: {
  resume: ResumeRecord;
  onChange?: () => void;
}) {
  const router = useRouter();
  const templateId: TemplateId = isTemplateId(resume.templateId)
    ? resume.templateId
    : "classic";
  const [previewContent, setPreviewContent] = useState<ResumeContent | null>(
    null,
  );
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [renameValue, setRenameValue] = useState(resume.title);
  const [pending, setPending] = useState<
    "duplicate" | "delete" | "rename" | "pdf" | null
  >(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void getResumeWithResolvedPhotos(resume.id).then((record) => {
      if (!cancelled && record) {
        setPreviewContent(record.content);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [resume.id, resume.updatedAt]);

  async function handleDuplicate() {
    setPending("duplicate");
    setError(null);
    const result = await duplicateResume(resume.id);
    setPending(null);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (result.record) {
      router.push(`/guest/resumes/${result.record.id}/edit`);
    }
  }

  async function handleDelete() {
    setPending("delete");
    setError(null);
    const result = await deleteResume(resume.id);
    setPending(null);
    if (result.error) {
      setError(result.error);
      return;
    }
    setDeleteOpen(false);
    onChange?.();
    router.refresh();
  }

  async function handleRename() {
    setPending("rename");
    setError(null);
    const result = await updateResume(resume.id, { title: renameValue });
    setPending(null);
    if (result.error) {
      setError(result.error);
      return;
    }
    setRenameOpen(false);
    onChange?.();
    router.refresh();
  }

  async function handlePdf() {
    setPending("pdf");
    setError(null);
    try {
      const record = await getResumeWithResolvedPhotos(resume.id);
      if (!record) {
        setError("Resume not found.");
        return;
      }
      const tid: TemplateId = isTemplateId(record.templateId)
        ? record.templateId
        : "classic";
      recordGuestPreviewActivity(resume.id);
      const blob = await generateResumePdfBlob({
        content: record.content,
        templateId: tid,
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${safeResumeFilename(record.title)}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "PDF failed.");
    } finally {
      setPending(null);
    }
  }

  const contentForThumb = previewContent ?? resume.content;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={`/guest/resumes/${resume.id}/edit`}
        className="group relative block bg-muted/50 p-4"
      >
        <div className="h-36 w-full sm:h-44">
          <ResumeCardThumbnail
            className="h-full w-full"
            content={contentForThumb}
            templateId={templateId}
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4 pt-3">
        <div>
          <h3 className="truncate font-heading text-base font-medium">
            <Link
              href={`/guest/resumes/${resume.id}/edit`}
              className="hover:text-primary"
            >
              {resume.title}
            </Link>
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Edited{" "}
            <time dateTime={new Date(resume.updatedAt).toISOString()}>
              {formatDistanceToNow(new Date(resume.updatedAt), {
                addSuffix: true,
              })}
            </time>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="font-normal">
            {getTemplateDisplayLabel(resume.templateId)}
          </Badge>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <CheckCircle2Icon className="size-3.5 text-success" aria-hidden />
            Saved locally
          </span>
        </div>
        {error ? <p className="text-xs text-destructive">{error}</p> : null}
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          <Link
            href={`/guest/resumes/${resume.id}/edit`}
            className={buttonVariants({ size: "sm", className: "flex-1 sm:flex-none" })}
          >
            <PencilIcon className="size-3.5" />
            Edit
          </Link>
          <Link
            href={`/guest/resumes/${resume.id}/preview`}
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "flex-1 sm:flex-none",
            })}
          >
            Preview
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label={`More actions for ${resume.title}`}
                  disabled={Boolean(pending)}
                />
              }
            >
              <MoreVerticalIcon className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem onClick={() => void handlePdf()}>
                <DownloadIcon className="size-4" />
                {pending === "pdf" ? "Preparing…" : "Download PDF"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => void handleDuplicate()}>
                <CopyIcon className="size-4" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setRenameValue(resume.title);
                  setRenameOpen(true);
                }}
              >
                <PencilIcon className="size-4" />
                Rename
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2Icon className="size-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete &quot;{resume.title}&quot;?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the resume from this device only.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-white hover:bg-destructive/90"
              onClick={(event) => {
                event.preventDefault();
                void handleDelete();
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog open={renameOpen} onOpenChange={setRenameOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Rename resume</AlertDialogTitle>
          </AlertDialogHeader>
          <Input
            value={renameValue}
            onChange={(event) => setRenameValue(event.target.value)}
            aria-label="Resume title"
          />
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => void handleRename()}>
              {pending === "rename" ? "Saving…" : "Save"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </article>
  );
}