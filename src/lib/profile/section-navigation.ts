import type { ProfileCompletionItemId } from "@/lib/profile/completion";
import type { ResumeContent } from "@/lib/resume/schema";
import { SECTION_IDS, type SectionId } from "@/lib/resume/schema";

export type ProfileSectionParam = "personal" | SectionId;

const PROFILE_SECTION_PREFIX = "profile-section";

export function profileSectionElementId(section: ProfileSectionParam): string {
  return `${PROFILE_SECTION_PREFIX}-${section}`;
}

type CompletionNavigationContent = Pick<ResumeContent, "personal" | "summary">;

export function profileCompletionItemHref(
  itemId: ProfileCompletionItemId,
  content: CompletionNavigationContent,
): string {
  const params = new URLSearchParams();
  params.set("tab", "resume");
  const { personal } = content;

  switch (itemId) {
    case "fullName":
      params.set("section", "personal");
      params.set("focus", "fullName");
      break;
    case "headlineOrSummary":
      if (personal.headline.trim().length > 0) {
        params.set("section", "summary");
        params.set("focus", "profile-focus-summary");
      } else {
        params.set("section", "personal");
        params.set("focus", "headline");
      }
      break;
    case "contactEmail":
      params.set("section", "personal");
      params.set("focus", "email");
      break;
    case "phoneOrLocation":
      params.set("section", "personal");
      params.set(
        "focus",
        personal.phone.trim().length > 0 ? "phone" : "location",
      );
      break;
    case "onlinePresence":
      params.set("section", "personal");
      if (personal.linkedin.trim().length === 0) {
        params.set(
          "focus",
          personal.website.trim().length > 0 ? "website" : "github",
        );
      } else {
        params.set("focus", "linkedin");
      }
      break;
    case "experience":
    case "education":
    case "skills":
    case "projects":
    case "certifications":
    case "languages":
    case "awards":
    case "references":
      params.set("section", itemId);
      break;
    default: {
      const _exhaustive: never = itemId;
      return _exhaustive;
    }
  }

  return `/profile?${params.toString()}`;
}

export function parseProfileSectionParam(
  value: string | null,
): ProfileSectionParam | null {
  if (value === "personal") {
    return "personal";
  }
  if (value && SECTION_IDS.includes(value as SectionId)) {
    return value as SectionId;
  }
  return null;
}