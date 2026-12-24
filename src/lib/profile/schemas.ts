import { z } from "zod";

import { resetPasswordSchema } from "@/lib/auth/schemas";
import {
  awardItemSchema,
  certificationItemSchema,
  educationItemSchema,
  experienceItemSchema,
  languageItemSchema,
  projectItemSchema,
  referenceItemSchema,
  skillItemSchema,
} from "@/lib/resume/schema";

export const profileResumeSectionsSchema = z.object({
  summary: z.string(),
  experience: z.array(experienceItemSchema),
  education: z.array(educationItemSchema),
  skills: z.array(skillItemSchema),
  projects: z.array(projectItemSchema),
  certifications: z.array(certificationItemSchema),
  languages: z.array(languageItemSchema),
  awards: z.array(awardItemSchema),
  references: z.array(referenceItemSchema),
});

export const profileSchema = z
  .object({
    fullName: z.string().min(1, "Name is required."),
    headline: z.string(),
    email: z.string(),
    phone: z.string(),
    location: z.string(),
    website: z.string(),
    linkedin: z.string(),
    github: z.string(),
  })
  .merge(profileResumeSectionsSchema);

/** Same rules as registration / reset-password (min length + confirm match). */
export const changePasswordSchema = resetPasswordSchema;

export type ProfileFormValues = z.infer<typeof profileSchema>;
export type ChangePasswordValues = z.infer<typeof resetPasswordSchema>;
