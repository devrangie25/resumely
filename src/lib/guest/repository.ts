import {
  GUEST_RESUME_LIMIT,
  guestPhotoRef,
  parseGuestPhotoRef,
} from "@/lib/guest/config";
import { getGuestDb, type GuestResumeRow } from "@/lib/guest/db";
import {
  base64ToBlob,
  blobToBase64,
  deleteGuestPhoto,
  getGuestPhotoBlob,
  guestPhotoReferenceForResume,
  resolveResumeContentPhotos,
  saveGuestPhoto,
} from "@/lib/guest/photos";
import {
  canImportResumeCount,
  guestExportBundleSchema,
  type GuestExportBundle,
} from "@/lib/guest/export";
import type { ResumeRecord } from "@/lib/resume/persistence";
import { createId, emptyResumeContent, parseResumeContent } from "@/lib/resume/defaults";
import {
  isTemplateId,
  resumeContentSchema,
  type ResumeContent,
  type TemplateId,
} from "@/lib/resume/schema";
import {
  clearGuestSessionMeta,
  clearLastActiveResumeId,
  ensureGuestId,
  getGuestId,
  isGuestSessionExpired,
  setLastActiveResumeId,
  touchGuestActivity,
} from "@/lib/guest/session";

function toRecord(row: GuestResumeRow): ResumeRecord {
  return {
    id: row.id,
    title: row.title,
    templateId: row.templateId,
    content: row.content,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

function storageErrorMessage(error: unknown): string {
  if (error instanceof DOMException && error.name === "QuotaExceededError") {
    return "This browser ran out of local storage. Export a backup or delete a resume.";
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Unable to save on this device.";
}

export async function ensureGuestSession(): Promise<string> {
  const guestId = ensureGuestId();
  await purgeExpired();
  return guestId;
}

export async function purgeExpired(): Promise<boolean> {
  if (!isGuestSessionExpired()) {
    return false;
  }
  await deleteAllGuestData();
  return true;
}

export async function hasGuestData(): Promise<boolean> {
  const guestId = getGuestId();
  if (!guestId) {
    return false;
  }
  const db = getGuestDb();
  const count = await db.resumes.where("guestId").equals(guestId).count();
  return count > 0;
}

export async function listResumes(): Promise<ResumeRecord[]> {
  const guestId = await ensureGuestSession();
  const db = getGuestDb();
  const rows = await db.resumes
    .where("guestId")
    .equals(guestId)
    .sortBy("updatedAt");
  rows.reverse();
  return rows.map(toRecord);
}

export async function getResume(id: string): Promise<ResumeRecord | null> {
  const guestId = getGuestId();
  if (!guestId) {
    return null;
  }
  const db = getGuestDb();
  const row = await db.resumes.get(id);
  if (!row || row.guestId !== guestId) {
    return null;
  }
  return toRecord(row);
}

export async function getResumeWithResolvedPhotos(
  id: string,
): Promise<ResumeRecord | null> {
  const record = await getResume(id);
  if (!record) {
    return null;
  }
  const content = await resolveResumeContentPhotos(record.content);
  return { ...record, content };
}

async function assertUnderLimit(guestId: string) {
  const db = getGuestDb();
  const count = await db.resumes.where("guestId").equals(guestId).count();
  if (count >= GUEST_RESUME_LIMIT) {
    throw new Error(
      `You can save up to ${GUEST_RESUME_LIMIT} resumes on this device. Delete one to create another.`,
    );
  }
}

export async function createResume(): Promise<
  { record: ResumeRecord; error: null } | { record: null; error: string }
> {
  try {
    const guestId = await ensureGuestSession();
    await assertUnderLimit(guestId);
    const now = Date.now();
    const id = createId();
    const row: GuestResumeRow = {
      id,
      guestId,
      title: "Untitled Resume",
      templateId: "classic",
      content: emptyResumeContent(),
      createdAt: now,
      updatedAt: now,
    };
    const db = getGuestDb();
    await db.resumes.add(row);
    touchGuestActivity();
    setLastActiveResumeId(id);
    return { record: toRecord(row), error: null };
  } catch (error) {
    return { record: null, error: storageErrorMessage(error) };
  }
}

export async function updateResume(
  id: string,
  payload: {
    title?: string;
    templateId?: TemplateId;
    content?: ResumeContent;
  },
): Promise<{ error: string | null }> {
  try {
    const guestId = await ensureGuestSession();
    const db = getGuestDb();
    const existing = await db.resumes.get(id);
    if (!existing || existing.guestId !== guestId) {
      return { error: "Resume not found." };
    }

    const updates: Partial<GuestResumeRow> = {
      updatedAt: Date.now(),
    };

    if (payload.title !== undefined) {
      updates.title = payload.title.trim() || "Untitled Resume";
    }

    if (payload.templateId && isTemplateId(payload.templateId)) {
      updates.templateId = payload.templateId;
    }

    if (payload.content) {
      const parsed = resumeContentSchema.safeParse(payload.content);
      updates.content = parsed.success
        ? parsed.data
        : parseResumeContent(payload.content);
    }

    await db.resumes.update(id, updates);
    touchGuestActivity();
    return { error: null };
  } catch (error) {
    return { error: storageErrorMessage(error) };
  }
}

export async function duplicateResume(
  id: string,
): Promise<
  { record: ResumeRecord; error: null } | { record: null; error: string }
> {
  try {
    const guestId = await ensureGuestSession();
    await assertUnderLimit(guestId);
    const source = await getResume(id);
    if (!source) {
      return { record: null, error: "Resume not found." };
    }

    const now = Date.now();
    const newId = createId();
    let content = structuredClone(source.content);
    const photoRef = parseGuestPhotoRef(content.personal.photoUrl);
    if (photoRef) {
      const blob = await getGuestPhotoBlob(photoRef);
      if (blob) {
        await saveGuestPhoto(newId, blob);
        content = {
          ...content,
          personal: {
            ...content.personal,
            photoUrl: guestPhotoReferenceForResume(newId),
          },
        };
      }
    }

    const row: GuestResumeRow = {
      id: newId,
      guestId,
      title: `Copy of ${source.title}`,
      templateId: source.templateId,
      content,
      createdAt: now,
      updatedAt: now,
    };
    const db = getGuestDb();
    await db.resumes.add(row);
    touchGuestActivity();
    return { record: toRecord(row), error: null };
  } catch (error) {
    return { record: null, error: storageErrorMessage(error) };
  }
}

export async function deleteResume(id: string): Promise<{ error: string | null }> {
  try {
    const guestId = getGuestId();
    if (!guestId) {
      return { error: "Resume not found." };
    }
    const db = getGuestDb();
    const existing = await db.resumes.get(id);
    if (!existing || existing.guestId !== guestId) {
      return { error: "Resume not found." };
    }
    await db.resumes.delete(id);
    await deleteGuestPhoto(id);
    touchGuestActivity();
    return { error: null };
  } catch (error) {
    return { error: storageErrorMessage(error) };
  }
}

export async function deleteAllGuestData(): Promise<void> {
  const db = getGuestDb();
  await db.resumes.clear();
  await db.photos.clear();
  clearGuestSessionMeta();
  clearLastActiveResumeId();
}

export async function buildExportBundle(): Promise<GuestExportBundle> {
  const guestId = getGuestId() ?? undefined;
  const records = await listResumes();
  const resumes = await Promise.all(
    records.map(async (record) => {
      const photoRef = parseGuestPhotoRef(record.content.personal.photoUrl);
      let photoBase64: string | undefined;
      let photoMimeType: string | undefined;
      if (photoRef) {
        const blob = await getGuestPhotoBlob(photoRef);
        if (blob) {
          photoBase64 = await blobToBase64(blob);
          photoMimeType = blob.type || "image/jpeg";
        }
      }
      return {
        id: record.id,
        title: record.title,
        templateId: record.templateId,
        content: record.content,
        photoBase64,
        photoMimeType,
      };
    }),
  );

  return guestExportBundleSchema.parse({
    version: 1,
    exportedAt: new Date().toISOString(),
    guestId,
    resumes,
  });
}

export async function importExportBundle(
  raw: unknown,
): Promise<{ imported: number; error: string | null }> {
  try {
    const parsed = guestExportBundleSchema.safeParse(raw);
    if (!parsed.success) {
      return { imported: 0, error: "This file is not a valid Resumely guest export." };
    }

    const guestId = await ensureGuestSession();
    const current = await listResumes();
    const limitCheck = canImportResumeCount(current.length, parsed.data.resumes.length);
    if (!limitCheck.ok) {
      return { imported: 0, error: limitCheck.error };
    }

    const db = getGuestDb();
    const now = Date.now();
    for (const item of parsed.data.resumes) {
      const id = createId();
      let content = item.content;
      if (item.photoBase64) {
        const mime = item.photoMimeType ?? "image/jpeg";
        const blob = await base64ToBlob(item.photoBase64, mime);
        await saveGuestPhoto(id, blob);
        content = {
          ...content,
          personal: {
            ...content.personal,
            photoUrl: guestPhotoRef(id),
          },
        };
      }
      const row: GuestResumeRow = {
        id,
        guestId,
        title: item.title.trim() || "Untitled Resume",
        templateId: isTemplateId(item.templateId) ? item.templateId : "classic",
        content,
        createdAt: now,
        updatedAt: now,
      };
      await db.resumes.add(row);
    }
    touchGuestActivity();
    return { imported: parsed.data.resumes.length, error: null };
  } catch (error) {
    return { imported: 0, error: storageErrorMessage(error) };
  }
}

export function recordGuestPreviewActivity(resumeId: string) {
  setLastActiveResumeId(resumeId);
  touchGuestActivity();
}