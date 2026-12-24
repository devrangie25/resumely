import { describe, expect, it } from "vitest";

import {
  applyProfileToNewResume,
  syncProfileIntoResumeContent,
} from "@/lib/profile/content";
import type { ProfileRow } from "@/lib/profile/defaults";
import { createId, emptyResumeContent } from "@/lib/resume/defaults";

function sampleProfile(): ProfileRow {
  return {
    id: "user-1",
    full_name: "Alex Rivera",
    headline: "Engineer",
    email: "alex@example.com",
    phone: "555-0100",
    location: "Austin, TX",
    website: "https://alex.dev",
    linkedin: "https://linkedin.com/in/alex",
    github: "https://github.com/alex",
    resume_content: {
      summary: "From profile summary.",
      experience: [
        {
          id: createId(),
          company: "Acme",
          title: "Engineer",
          location: "",
          startDate: "2020-01",
          endDate: "",
          current: true,
          bullets: ["Built things"],
        },
      ],
      education: [],
      skills: [{ id: createId(), name: "TypeScript" }],
      projects: [],
      certifications: [],
      languages: [],
      awards: [],
      references: [],
    },
    auth_provider: null,
    avatar_url: null,
    created_at: "",
    updated_at: "",
  };
}

describe("syncProfileIntoResumeContent", () => {
  it("replaces profile-managed fields but keeps photo and layout", () => {
    const current = emptyResumeContent();
    current.personal.fullName = "Old Name";
    current.personal.photoUrl = "https://example.com/photo.jpg";
    current.summary = "Old summary";
    current.theme = { primary: "#663399" };
    current.sectionVisibility.summary = false;

    const synced = syncProfileIntoResumeContent(
      current,
      sampleProfile(),
      "fallback@example.com",
    );

    expect(synced.personal.fullName).toBe("Alex Rivera");
    expect(synced.personal.photoUrl).toBe("https://example.com/photo.jpg");
    expect(synced.summary).toBe("From profile summary.");
    expect(synced.experience).toHaveLength(1);
    expect(synced.experience[0]?.company).toBe("Acme");
    expect(synced.theme).toEqual({ primary: "#663399" });
    expect(synced.sectionVisibility.summary).toBe(false);
  });

  it("matches applyProfileToNewResume for personal and sections when starting empty", () => {
    const profile = sampleProfile();
    const fromNew = applyProfileToNewResume(profile, "fallback@example.com");
    const synced = syncProfileIntoResumeContent(
      emptyResumeContent(),
      profile,
      "fallback@example.com",
    );

    expect(synced.personal).toEqual(fromNew.personal);
    expect(synced.summary).toBe(fromNew.summary);
    expect(synced.experience).toEqual(fromNew.experience);
    expect(synced.skills).toEqual(fromNew.skills);
  });
});