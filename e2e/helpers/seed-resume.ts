import type { ResumeContent, TemplateId } from "../../src/lib/resume/schema";
import {
  supabaseAsUser,
  type UserCredentials,
} from "./supabase-as-user";

export type { UserCredentials };

export type InsertedResume = {
  id: string;
  title: string;
  templateId: TemplateId;
};

export async function clearResumesForUser(
  userId: string,
  credentials: UserCredentials,
): Promise<void> {
  const supabase = await supabaseAsUser(credentials);
  const { error } = await supabase.from("resumes").delete().eq("user_id", userId);
  if (error) {
    throw new Error(error.message);
  }
}

export async function insertResumeForUser(
  userId: string,
  input: {
    title: string;
    templateId: TemplateId;
    content: ResumeContent;
  },
  credentials: UserCredentials,
): Promise<InsertedResume> {
  const supabase = await supabaseAsUser(credentials);
  const { data, error } = await supabase
    .from("resumes")
    .insert({
      user_id: userId,
      title: input.title,
      template_id: input.templateId,
      content: input.content,
    })
    .select("id, title, template_id")
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Resume insert failed");
  }

  return {
    id: data.id,
    title: data.title,
    templateId: data.template_id as TemplateId,
  };
}