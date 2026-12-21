import { GUEST_STORAGE_KEYS, GUEST_TTL_DAYS } from "@/lib/guest/config";

function readStorage(key: string): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // quota or private mode — caller handles missing persistence
  }
}

function removeStorage(key: string) {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export function getGuestId(): string | null {
  return readStorage(GUEST_STORAGE_KEYS.guestId);
}

export function ensureGuestId(): string {
  const existing = getGuestId();
  if (existing) {
    return existing;
  }
  const id = crypto.randomUUID();
  writeStorage(GUEST_STORAGE_KEYS.guestId, id);
  writeStorage(GUEST_STORAGE_KEYS.lastActivityAt, String(Date.now()));
  return id;
}

export function getLastActivityAt(): number | null {
  const raw = readStorage(GUEST_STORAGE_KEYS.lastActivityAt);
  if (!raw) {
    return null;
  }
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : null;
}

export function touchGuestActivity() {
  writeStorage(GUEST_STORAGE_KEYS.lastActivityAt, String(Date.now()));
}

export function getLastActiveResumeId(): string | null {
  return readStorage(GUEST_STORAGE_KEYS.lastActiveResumeId);
}

export function setLastActiveResumeId(resumeId: string) {
  writeStorage(GUEST_STORAGE_KEYS.lastActiveResumeId, resumeId);
}

export function clearLastActiveResumeId() {
  removeStorage(GUEST_STORAGE_KEYS.lastActiveResumeId);
}

export function clearGuestSessionMeta() {
  removeStorage(GUEST_STORAGE_KEYS.guestId);
  removeStorage(GUEST_STORAGE_KEYS.lastActiveResumeId);
  removeStorage(GUEST_STORAGE_KEYS.lastActivityAt);
}

export function isGuestSessionExpired(now = Date.now()): boolean {
  const last = getLastActivityAt();
  if (last === null) {
    return false;
  }
  const ttlMs = GUEST_TTL_DAYS * 24 * 60 * 60 * 1000;
  return now - last > ttlMs;
}

export function msUntilGuestExpiry(now = Date.now()): number | null {
  const last = getLastActivityAt();
  if (last === null) {
    return null;
  }
  const ttlMs = GUEST_TTL_DAYS * 24 * 60 * 60 * 1000;
  return last + ttlMs - now;
}