import { z } from "zod";

import {
  GUEST_EXPORT_VERSION,
  GUEST_RESUME_LIMIT,
} from "@/lib/guest/config";
import { isTemplateId, resumeContentSchema } from "@/lib/resume/schema";

export const guestExportResumeSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string(),
  templateId: z.string().refine((id) => isTemplateId(id), "Invalid template"),
  content: resumeContentSchema,
  photoBase64: z.string().optional(),
  photoMimeType: z.string().optional(),
});

export const guestExportBundleSchema = z.object({
  version: z.literal(GUEST_EXPORT_VERSION),
  exportedAt: z.string().datetime(),
  guestId: z.string().uuid().optional(),
  resumes: z.array(guestExportResumeSchema).min(1),
});

export type GuestExportBundle = z.infer<typeof guestExportBundleSchema>;
export type GuestExportResume = z.infer<typeof guestExportResumeSchema>;

export function parseGuestExportBundle(raw: unknown) {
  return guestExportBundleSchema.safeParse(raw);
}

export function canImportResumeCount(
  currentCount: number,
  incomingCount: number,
): { ok: true } | { ok: false; error: string } {
  if (currentCount + incomingCount > GUEST_RESUME_LIMIT) {
    return {
      ok: false,
      error: `You can save up to ${GUEST_RESUME_LIMIT} resumes on this device. Remove one or export before importing.`,
    };
  }
  return { ok: true };
}