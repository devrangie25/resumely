export const GUEST_RESUME_LIMIT = 3;
export const GUEST_TTL_DAYS = 30;
export const GUEST_AUTOSAVE_DEBOUNCE_MS = 1500;
export const GUEST_EXPORT_VERSION = 1;

export const GUEST_DB_NAME = "resumely-guest";

export const GUEST_STORAGE_KEYS = {
  guestId: "resumely.guestId",
  lastActiveResumeId: "resumely.guestLastActiveResumeId",
  lastActivityAt: "resumely.guestLastActivityAt",
} as const;

export const GUEST_PHOTO_SCHEME = "resumely-guest-photo:";

export function guestPhotoRef(resumeId: string) {
  return `${GUEST_PHOTO_SCHEME}${resumeId}`;
}

export function parseGuestPhotoRef(url: string): string | null {
  if (!url.startsWith(GUEST_PHOTO_SCHEME)) {
    return null;
  }
  const id = url.slice(GUEST_PHOTO_SCHEME.length);
  return id.length > 0 ? id : null;
}