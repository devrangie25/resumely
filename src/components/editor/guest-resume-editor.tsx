"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { GuestPhotoUpload } from "@/components/editor/guest-photo-upload";
import {
  ResumeDraftEditor,
  type DraftSaveStatus,
} from "@/components/editor/resume-draft-editor";
import { GuestAccountBanner } from "@/components/guest/guest-account-banner";
import { DownloadPdfButton } from "@/components/pdf/download-pdf-button";
import { GUEST_AUTOSAVE_DEBOUNCE_MS } from "@/lib/guest/config";
import { resolveResumeContentPhotos } from "@/lib/guest/photos";
import {
  recordGuestPreviewActivity,
  updateResume as updateGuestResume,
} from "@/lib/guest/repository";
import { setLastActiveResumeId, touchGuestActivity } from "@/lib/guest/session";
import { parseResumeContent } from "@/lib/resume/defaults";
import {
  isTemplateId,
  type ResumeContent,
  type TemplateId,
} from "@/lib/resume/schema";
import type { ResumeRecord } from "@/lib/resume/persistence";

export function GuestResumeEditor({
  resumeId,
  initialRecord,
}: {
  resumeId: string;
  initialRecord: ResumeRecord;
}) {
  const [title, setTitle] = useState(initialRecord.title);
  const [templateId, setTemplateId] = useState<TemplateId>(
    isTemplateId(initialRecord.templateId)
      ? initialRecord.templateId
      : "classic",
  );
  const [content, setContent] = useState<ResumeContent>(() =>
    parseResumeContent(initialRecord.content),
  );
  const [previewContent, setPreviewContent] = useState(content);
  const [status, setStatus] = useState<DraftSaveStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const skipFirstSave = useRef(true);

  useEffect(() => {
    setLastActiveResumeId(resumeId);
    touchGuestActivity();
  }, [resumeId]);

  useEffect(() => {
    let cancelled = false;
    void resolveResumeContentPhotos(content).then((resolved) => {
      if (!cancelled) {
        setPreviewContent(resolved);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [content]);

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
      const toStore = { ...content };
      if (toStore.personal.photoUrl.startsWith("blob:")) {
        // keep guest ref from last PhotoUpload onChange
      }
      const result = await updateGuestResume(resumeId, {
        title,
        templateId,
        content: toStore,
      });
      if (result.error) {
        setError(result.error);
        setStatus("error");
        return;
      }
      setError(null);
      setStatus("saved");
    }, GUEST_AUTOSAVE_DEBOUNCE_MS);

    return () => window.clearTimeout(timeout);
  }, [snapshot, resumeId, title, templateId, content]);

  return (
    <ResumeDraftEditor
      title={title}
      setTitle={setTitle}
      templateId={templateId}
      setTemplateId={setTemplateId}
      content={content}
      previewContent={previewContent}
      setContent={setContent}
      saveStatus={status}
      saveError={error}
      idleStatusLabel="Saved on this device only — create an account for cloud backup."
      previewHref={`/guest/resumes/${resumeId}/preview`}
      promotionSlot={<GuestAccountBanner variant="compact" className="mb-2" />}
      toolbarActions={
        <DownloadPdfButton
          content={previewContent}
          templateId={templateId}
          title={title}
          onDownloadStart={() => recordGuestPreviewActivity(resumeId)}
        />
      }
      photoSlot={({ showModernPhoto }) =>
        showModernPhoto ? (
          <GuestPhotoUpload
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