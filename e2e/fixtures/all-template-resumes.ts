import { multipageSampleResumes } from "../../src/lib/resume/multipage-samples";
import { moreMultipageSampleResumes } from "../../src/lib/resume/multipage-samples-more";
import {
  TEMPLATE_IDS,
  type TemplateId,
} from "../../src/lib/resume/schema";

export type TemplateResumeSeed = {
  title: string;
  templateId: TemplateId;
  content: (typeof multipageSampleResumes)[number]["content"];
};

/** One multipage, all-sections sample per template variant (22 total). */
export function allTemplateResumeSeeds(): TemplateResumeSeed[] {
  const merged = [...multipageSampleResumes, ...moreMultipageSampleResumes];
  const byId = new Map<TemplateId, TemplateResumeSeed>();
  for (const sample of merged) {
    byId.set(sample.templateId, sample);
  }

  const missing = TEMPLATE_IDS.filter((id) => !byId.has(id));
  if (missing.length > 0) {
    throw new Error(
      `Missing multipage sample content for templates: ${missing.join(", ")}`,
    );
  }

  return TEMPLATE_IDS.map((id) => byId.get(id)!);
}