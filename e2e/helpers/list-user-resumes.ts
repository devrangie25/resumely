import type { TemplateId } from "../../src/lib/resume/schema";
import { supabaseAsUser, type UserCredentials } from "./supabase-as-user";

export type ListedResume = {
  id: string;
  templateId: TemplateId;
  title: string;
};

export async function listResumesForUser(
  credentials: UserCredentials,
): Promise<ListedResume[]> {
  const supabase = await supabaseAsUser(credentials);
  const { data, error } = await supabase
    .from("resumes")
    .select("id, title, template_id")
    .order("template_id");

  if (error || !data) {
    throw new Error(error?.message ?? "Failed to list resumes");
  }

  return data.map((row) => ({
    id: row.id,
    templateId: row.template_id as TemplateId,
    title: row.title,
  }));
}