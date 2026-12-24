import { describe, expect, it } from "vitest";

import { getProfileCompletion } from "@/lib/profile/completion";
import { createId, emptyResumeContent } from "@/lib/resume/defaults";

function completeResumeContent() {
  const content = emptyResumeContent();
  content.personal.fullName = "Alex Rivera";
  content.personal.headline = "Engineer";
  content.personal.email = "alex@example.com";
  content.personal.phone = "555-0100";
  content.personal.linkedin = "https://linkedin.com/in/alex";
  content.summary = "Full-stack engineer with 8 years of experience.";
  content.experience = [
    {
      id: createId(),
      company: "Acme",
      title: "Engineer",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      bullets: [],
    },
  ];
  content.education = [
    {
      id: createId(),
      school: "State University",
      degree: "BS",
      field: "",
      location: "",
      startDate: "",
      endDate: "",
      details: "",
    },
  ];
  content.skills = [{ id: createId(), name: "TypeScript" }];
  content.projects = [{ id: createId(), name: "App", description: "", url: "" }];
  content.certifications = [
    { id: createId(), name: "AWS", issuer: "", date: "", url: "" },
  ];
  content.languages = [{ id: createId(), name: "English", proficiency: "Native" }];
  content.awards = [
    { id: createId(), title: "Excellence", issuer: "", date: "", description: "" },
  ];
  content.references = [
    {
      id: createId(),
      name: "Jamie Lee",
      title: "",
      company: "",
      email: "",
      phone: "",
    },
  ];
  return content;
}

describe("getProfileCompletion", () => {
  it("returns 0% for an empty profile", () => {
    const result = getProfileCompletion(emptyResumeContent());
    expect(result.percent).toBe(0);
    expect(result.items.length).toBe(13);
    expect(result.items.every((item) => !item.done)).toBe(true);
  });

  it("marks partial progress when only the name is set", () => {
    const content = emptyResumeContent();
    content.personal.fullName = "Alex Rivera";
    const result = getProfileCompletion(content);
    expect(result.percent).toBe(8);
    expect(result.items.find((item) => item.id === "fullName")?.done).toBe(true);
  });

  it("returns 100% when all checklist items are satisfied", () => {
    const result = getProfileCompletion(completeResumeContent());
    expect(result.percent).toBe(100);
    expect(result.items.every((item) => item.done)).toBe(true);
  });

  it("counts headline as satisfying headline or summary", () => {
    const content = emptyResumeContent();
    content.personal.fullName = "Alex";
    content.personal.headline = "Product Designer";

    const result = getProfileCompletion(content);
    expect(result.items.find((item) => item.id === "headlineOrSummary")?.done).toBe(
      true,
    );
  });

  it("treats location as satisfying phone or location", () => {
    const content = emptyResumeContent();
    content.personal.location = "Austin, TX";

    const result = getProfileCompletion(content);
    expect(result.items.find((item) => item.id === "phoneOrLocation")?.done).toBe(
      true,
    );
  });
});