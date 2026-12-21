import type { ResumeContent, TemplateId } from "@/lib/resume/schema";

export type ResumeRecord = {
  id: string;
  title: string;
  templateId: TemplateId;
  content: ResumeContent;
  updatedAt: number;
  createdAt: number;
};