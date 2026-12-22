"use client";

import { useEffect, useRef, useState } from "react";

import { PhotoCropDialog } from "@/components/editor/photo-crop-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  deleteGuestPhoto,
  guestPhotoReferenceForResume,
  resolveGuestPhotoUrl,
  saveGuestPhoto,
} from "@/lib/guest/photos";
import { parseGuestPhotoRef } from "@/lib/guest/config";

const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function GuestPhotoUpload({
  resumeId,
  photoUrl,
  onChange,
}: {
  resumeId: string;
  photoUrl: string;
  onChange: (url: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [displayUrl, setDisplayUrl] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!photoUrl) {
        setDisplayUrl("");
        return;
      }
      if (photoUrl.startsWith("blob:") || photoUrl.startsWith("data:")) {
        setDisplayUrl(photoUrl);
        return;
      }
      const resolved = await resolveGuestPhotoUrl(photoUrl);
      if (!cancelled) {
        setDisplayUrl(resolved);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [photoUrl]);

  async function persistBlob(blob: Blob) {
    setPending(true);
    setError(null);
    try {
      await saveGuestPhoto(resumeId, blob);
      const ref = guestPhotoReferenceForResume(resumeId);
      onChange(ref);
      const objectUrl = URL.createObjectURL(blob);
      setDisplayUrl(objectUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save photo.");
    } finally {
      setPending(false);
    }
  }

  async function uploadFile(file: File) {
    if (!ALLOWED_TYPES.includes(file.type) && file.type !== "image/jpeg") {
      setError("Use a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Keep the photo under 2 MB.");
      return;
    }
    await persistBlob(file);
  }

  function openFile(file: File) {
    setError(null);
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Use a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Keep the photo under 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setCropSrc(String(reader.result));
    reader.readAsDataURL(file);
  }

  async function handleRemove() {
    if (!photoUrl) return;
    setPending(true);
    setError(null);
    const refId = parseGuestPhotoRef(photoUrl);
    if (refId) {
      await deleteGuestPhoto(refId);
    } else {
      await deleteGuestPhoto(resumeId);
    }
    onChange("");
    setDisplayUrl("");
    setPending(false);
  }

  return (
    <div className="grid gap-2 sm:col-span-2">
      <Label htmlFor="guest-resume-photo">Profile photo</Label>
      <p className="text-xs text-muted-foreground">
        Stored on this device only. Shown on Modern designs. JPG, PNG, or WebP,
        up to 2 MB.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        {displayUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={displayUrl}
            alt="Resume photo"
            className="size-16 rounded-full object-cover ring-1 ring-border"
          />
        ) : (
          <div className="flex size-16 items-center justify-center rounded-full bg-muted text-xs text-muted-foreground">
            No photo
          </div>
        )}
        <input
          ref={inputRef}
          id="guest-resume-photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) openFile(file);
            event.target.value = "";
          }}
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={pending}
          onClick={() => inputRef.current?.click()}
        >
          {pending ? "Saving..." : displayUrl ? "Replace photo" : "Upload photo"}
        </Button>
        {displayUrl ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={pending}
            onClick={() => setCropSrc(displayUrl)}
          >
            Crop photo
          </Button>
        ) : null}
        {displayUrl ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={pending}
            onClick={() => void handleRemove()}
          >
            Remove photo
          </Button>
        ) : null}
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <PhotoCropDialog
        open={Boolean(cropSrc)}
        imageSrc={cropSrc}
        onOpenChange={(open) => {
          if (!open) setCropSrc(null);
        }}
        onCropped={(file) => {
          void uploadFile(file);
        }}
      />
    </div>
  );
}