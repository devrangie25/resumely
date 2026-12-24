import type { ProfileRow } from "@/lib/profile/defaults";
import { mergeProfileIntoPersonal } from "@/lib/profile/defaults";
import type { ProfileFormValues } from "@/lib/profile/schemas";
import { emptyResumeContent } from "@/lib/resume/defaults";
import type { ResumeContent } from "@/lib/resume/schema";

export type ProfileResumeSections = Pick<
  ResumeContent,
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "languages"
  | "awards"
  | "references"
>;

export function emptyProfileResumeSections(): ProfileResumeSections {
  return {
    summary: "",
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    awards: [],
    references: [],
  };
}

export function parseProfileResumeSections(value: unknown): ProfileResumeSections {
  const fallback = emptyProfileResumeSections();
  if (!value || typeof value !== "object") {
    return fallback;
  }

  const input = value as Partial<ProfileResumeSections>;
  return {
    summary: input.summary ?? "",
    experience: input.experience ?? [],
    education: input.education ?? [],
    skills: input.skills ?? [],
    projects: input.projects ?? [],
    certifications: input.certifications ?? [],
    languages: input.languages ?? [],
    awards: input.awards ?? [],
    references: input.references ?? [],
  };
}

export function profileResumeSectionsFromRow(
  profile: ProfileRow | null,
): ProfileResumeSections {
  return parseProfileResumeSections(profile?.resume_content);
}

export function applyProfileToNewResume(
  profile: ProfileRow | null,
  authEmail = "",
): ResumeContent {
  const content = emptyResumeContent();
  const sections = profileResumeSectionsFromRow(profile);

  return {
    ...content,
    personal: mergeProfileIntoPersonal(content.personal, profile, authEmail),
    ...sections,
  };
}

/** Overwrites profile-managed resume fields; keeps photo, theme, and section layout. */
export function syncProfileIntoResumeContent(
  current: ResumeContent,
  profile: ProfileRow | null,
  authEmail = "",
): ResumeContent {
  const fromProfile = applyProfileToNewResume(profile, authEmail);

  return {
    ...current,
    personal: {
      ...fromProfile.personal,
      photoUrl: current.personal.photoUrl,
    },
    summary: fromProfile.summary,
    experience: fromProfile.experience,
    education: fromProfile.education,
    skills: fromProfile.skills,
    projects: fromProfile.projects,
    certifications: fromProfile.certifications,
    languages: fromProfile.languages,
    awards: fromProfile.awards,
    references: fromProfile.references,
  };
}

export function profileToEditorContent(
  profile: ProfileRow | null,
  authEmail = "",
): ResumeContent {
  return applyProfileToNewResume(profile, authEmail);
}

export function profileFormValuesFromContent(
  content: ResumeContent,
): ProfileFormValues {
  return {
    fullName: content.personal.fullName,
    headline: content.personal.headline,
    email: content.personal.email,
    phone: content.personal.phone,
    location: content.personal.location,
    website: content.personal.website,
    linkedin: content.personal.linkedin,
    github: content.personal.github,
    summary: content.summary,
    experience: content.experience,
    education: content.education,
    skills: content.skills,
    projects: content.projects,
    certifications: content.certifications,
    languages: content.languages,
    awards: content.awards,
    references: content.references,
  };
}

export function serializeProfileContent(content: ResumeContent): string {
  return JSON.stringify(profileFormValuesFromContent(content));
}

export function isProfileContentDirty(
  initial: ResumeContent,
  current: ResumeContent,
): boolean {
  return serializeProfileContent(initial) !== serializeProfileContent(current);
}
