import type { ResumeContent } from "@/lib/resume/schema";

export type ProfileCompletionItemId =
  | "fullName"
  | "headlineOrSummary"
  | "contactEmail"
  | "phoneOrLocation"
  | "onlinePresence"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "languages"
  | "awards"
  | "references";

export type ProfileCompletionItem = {
  id: ProfileCompletionItemId;
  label: string;
  done: boolean;
};

export type ProfileCompletion = {
  percent: number;
  items: ProfileCompletionItem[];
};

function hasText(value: string): boolean {
  return value.trim().length > 0;
}

function hasNamedEntry<T>(
  items: T[],
  getLabel: (item: T) => string,
): boolean {
  return items.some((item) => hasText(getLabel(item)));
}

export function getProfileCompletion(content: ResumeContent): ProfileCompletion {
  const { personal } = content;

  const items: ProfileCompletionItem[] = [
    {
      id: "fullName",
      label: "Add your full name",
      done: hasText(personal.fullName),
    },
    {
      id: "headlineOrSummary",
      label: "Add a job headline or professional summary",
      done: hasText(personal.headline) || hasText(content.summary),
    },
    {
      id: "contactEmail",
      label: "Add a contact email for your resumes",
      done: hasText(personal.email),
    },
    {
      id: "phoneOrLocation",
      label: "Add a phone number or location",
      done: hasText(personal.phone) || hasText(personal.location),
    },
    {
      id: "onlinePresence",
      label: "Add a website, LinkedIn, or GitHub link",
      done:
        hasText(personal.website) ||
        hasText(personal.linkedin) ||
        hasText(personal.github),
    },
    {
      id: "experience",
      label: "Add at least one work experience with a job title",
      done: hasNamedEntry(content.experience, (entry) => entry.title),
    },
    {
      id: "education",
      label: "Add at least one education entry",
      done: hasNamedEntry(
        content.education,
        (entry) => entry.school || entry.degree,
      ),
    },
    {
      id: "skills",
      label: "Add at least one skill",
      done: hasNamedEntry(content.skills, (entry) => entry.name),
    },
    {
      id: "projects",
      label: "Add at least one project",
      done: hasNamedEntry(content.projects, (entry) => entry.name),
    },
    {
      id: "certifications",
      label: "Add at least one certification",
      done: hasNamedEntry(content.certifications, (entry) => entry.name),
    },
    {
      id: "languages",
      label: "Add at least one language",
      done: hasNamedEntry(content.languages, (entry) => entry.name),
    },
    {
      id: "awards",
      label: "Add at least one award",
      done: hasNamedEntry(content.awards, (entry) => entry.title),
    },
    {
      id: "references",
      label: "Add at least one reference",
      done: hasNamedEntry(content.references, (entry) => entry.name),
    },
  ];

  const doneCount = items.filter((item) => item.done).length;
  const percent =
    items.length === 0 ? 0 : Math.round((doneCount / items.length) * 100);

  return { percent, items };
}