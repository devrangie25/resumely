import {
  GUEST_PHOTO_SCHEME,
  guestPhotoRef,
  parseGuestPhotoRef,
} from "@/lib/guest/config";
import { getGuestDb } from "@/lib/guest/db";
import type { ResumeContent } from "@/lib/resume/schema";

const objectUrlCache = new Map<string, string>();

export async function saveGuestPhoto(resumeId: string, blob: Blob) {
  const db = getGuestDb();
  await db.photos.put({ resumeId, blob });
  revokeGuestPhotoObjectUrl(resumeId);
}

export async function deleteGuestPhoto(resumeId: string) {
  const db = getGuestDb();
  await db.photos.delete(resumeId);
  revokeGuestPhotoObjectUrl(resumeId);
}

export async function getGuestPhotoBlob(resumeId: string): Promise<Blob | null> {
  const db = getGuestDb();
  const row = await db.photos.get(resumeId);
  return row?.blob ?? null;
}

export function revokeGuestPhotoObjectUrl(resumeId: string) {
  const cached = objectUrlCache.get(resumeId);
  if (cached) {
    URL.revokeObjectURL(cached);
    objectUrlCache.delete(resumeId);
  }
}

export async function resolveGuestPhotoUrl(photoUrl: string): Promise<string> {
  const resumeId = parseGuestPhotoRef(photoUrl);
  if (!resumeId) {
    return photoUrl;
  }
  const cached = objectUrlCache.get(resumeId);
  if (cached) {
    return cached;
  }
  const blob = await getGuestPhotoBlob(resumeId);
  if (!blob) {
    return "";
  }
  const objectUrl = URL.createObjectURL(blob);
  objectUrlCache.set(resumeId, objectUrl);
  return objectUrl;
}

export async function resolveResumeContentPhotos(
  content: ResumeContent,
): Promise<ResumeContent> {
  const photoUrl = content.personal.photoUrl;
  if (!photoUrl || !photoUrl.startsWith(GUEST_PHOTO_SCHEME)) {
    return content;
  }
  const resolved = await resolveGuestPhotoUrl(photoUrl);
  return {
    ...content,
    personal: { ...content.personal, photoUrl: resolved },
  };
}

export function guestPhotoReferenceForResume(resumeId: string) {
  return guestPhotoRef(resumeId);
}

export async function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") {
        reject(new Error("Unable to read photo."));
        return;
      }
      const base64 = result.split(",")[1];
      if (!base64) {
        reject(new Error("Unable to read photo."));
        return;
      }
      resolve(base64);
    };
    reader.onerror = () => reject(reader.error ?? new Error("Unable to read photo."));
    reader.readAsDataURL(blob);
  });
}

export async function base64ToBlob(base64: string, mimeType: string): Promise<Blob> {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}