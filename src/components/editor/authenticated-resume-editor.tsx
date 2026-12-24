"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import {
  ResumeDraftEditor,
  type DraftSaveStatus,
} from "@/components/editor/resume-draft-editor";
import { PhotoUpload } from "@/components/editor/photo-upload";
import { DownloadPdfButton } from "@/components/pdf/download-pdf-button";
import { SendResumeButton } from "@/components/resume/send-resume-button";
import { SyncProfileToResumeButton } from "@/components/resume/sync-profile-to-resume-button";
import { updateResume } from "@/lib/resume/actions";
import { parseResumeContent } from "@/lib/resume/defaults";
import {
  isTemplateId,
  type ResumeContent,
  type TemplateId,
} from "@/lib/resume/schema";
import type { Json } from "@/lib/supabase/database.types";

const AUTH_AUTOSAVE_MS = 800;

export function AuthenticatedResumeEditor({
  resumeId,
  initialTitle,
  initialTemplateId,
  initialContent,
}: {
  resumeId: string;
  initialTitle: string;
  initialTemplateId: string;
  initialContent: Json;
}) {
  const [title, setTitle] = useState(initialTitle);
  const [templateId, setTemplateId] = useState<TemplateId>(
    isTemplateId(initialTemplateId) ? initialTemplateId : "classic",
  );
  const [content, setContent] = useState<ResumeContent>(() =>
    parseResumeContent(initialContent),
  );
  const [status, setStatus] = useState<DraftSaveStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const skipFirstSave = useRef(true);

  const snapshot = useMemo(
    () => JSON.stringify({ title, templateId, content }),
    [title, templateId, content],
  );

  useEffect(() => {
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }

    const timeout = window.setTimeout(async () => {
      setStatus("saving");
      const result = await updateResume(resumeId, {
        title,
        templateId,
        content,
      });
      if (result.error) {
        setError(result.error);
        setStatus("error");
        return;
      }
      setError(null);
      setStatus("saved");
    }, AUTH_AUTOSAVE_MS);

    return () => window.clearTimeout(timeout);
  }, [snapshot, resumeId, title, templateId, content]);

  return (
    <ResumeDraftEditor
      title={title}
      setTitle={setTitle}
      templateId={templateId}
      setTemplateId={setTemplateId}
      content={content}
      setContent={setContent}
      saveStatus={status}
      saveError={error}
      previewHref={`/resumes/${resumeId}/preview`}
      toolbarActions={
        <>
          <SyncProfileToResumeButton
            resumeId={resumeId}
            onSynced={(synced) => {
              setContent(synced);
              setError(null);
              setStatus("saved");
            }}
          />
          <SendResumeButton
            resumeId={resumeId}
            content={content}
            templateId={templateId}
            title={title}
          />
          <DownloadPdfButton
            resumeId={resumeId}
            content={content}
            templateId={templateId}
            title={title}
          />
        </>
      }
      photoSlot={({ showModernPhoto }) =>
        showModernPhoto ? (
          <PhotoUpload
            resumeId={resumeId}
            photoUrl={content.personal.photoUrl}
            onChange={(url) =>
              setContent((current) => ({
                ...current,
                personal: { ...current.personal, photoUrl: url },
              }))
            }
          />
        ) : null
      }
    />
  );
}

export function ResumeEditor(
  props: Parameters<typeof AuthenticatedResumeEditor>[0],
) {
  return <AuthenticatedResumeEditor {...props} />;
}