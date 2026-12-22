import { emptyResumeContent } from "@/lib/resume/defaults";
import type { ResumeContent } from "@/lib/resume/schema";

export const HERO_DEMO_COPY = {
  fullName: "Alex Chen",
  headline: "Software Engineer",
  email: "alex.chen@email.com",
  location: "Austin, TX",
  summary:
    "Full-stack engineer with a focus on reliable products, clear UX, and maintainable systems.",
  experience: {
    company: "Northline Labs",
    title: "Senior Software Engineer",
    bullets: [
      "Shipped a customer portal used by 40k monthly active users.",
      "Reduced API latency by 35% through query tuning and caching.",
    ],
  },
  education: {
    school: "University of Texas at Austin",
    degree: "B.S.",
    field: "Computer Science",
  },
  skills: ["TypeScript", "React", "Node.js", "PostgreSQL", "System design"],
} as const;

export const HERO_DEMO_TEMPLATE = "modern" as const;

/** Discrete stages for the hero build animation (preview + editor). */
export function heroDemoContent(stage: number): ResumeContent {
  const content = emptyResumeContent();
  const copy = HERO_DEMO_COPY;

  if (stage >= 1) {
    content.personal.fullName = copy.fullName.slice(
      0,
      stage === 1 ? copy.fullName.length : copy.fullName.length,
    );
  }
  if (stage >= 2) {
    content.personal.fullName = copy.fullName;
    content.personal.headline = copy.headline;
  }
  if (stage >= 3) {
    content.personal.email = copy.email;
    content.personal.location = copy.location;
  }
  if (stage >= 4) {
    content.summary = copy.summary;
  }
  if (stage >= 5) {
    content.experience = [
      {
        id: "demo-exp",
        company: copy.experience.company,
        title: copy.experience.title,
        location: copy.location,
        startDate: "2021",
        endDate: "",
        current: true,
        bullets: [],
      },
    ];
  }
  if (stage >= 6) {
    content.experience[0].bullets = [...copy.experience.bullets];
  }
  if (stage >= 7) {
    content.education = [
      {
        id: "demo-edu",
        school: copy.education.school,
        degree: copy.education.degree,
        field: copy.education.field,
        location: copy.location,
        startDate: "2015",
        endDate: "2019",
        details: "",
      },
    ];
    content.skills = copy.skills.map((name, index) => ({
      id: `demo-sk-${index}`,
      name,
    }));
  }

  return content;
}

export type HeroEditorField =
  | "fullName"
  | "headline"
  | "contact"
  | "summary"
  | "experience"
  | "skills";

export function activeHeroField(stage: number): HeroEditorField | null {
  if (stage <= 0) return null;
  if (stage === 1) return "fullName";
  if (stage === 2) return "headline";
  if (stage === 3) return "contact";
  if (stage === 4) return "summary";
  if (stage <= 6) return "experience";
  if (stage >= 7) return "skills";
  return null;
}