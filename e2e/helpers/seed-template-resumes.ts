import { createClient } from "@supabase/supabase-js";

import { allTemplateResumeSeeds } from "../fixtures/all-template-resumes";
import { supabasePublicEnv } from "./load-env";

export type SeededResume = {
  id: string;
  templateId: string;
  title: string;
};

export async function seedAllTemplateResumesForUser(
  userId: string,
): Promise<SeededResume[]> {
  const { url, key, ready } = supabasePublicEnv();
  if (!ready || !url || !key) {
    throw new Error("Supabase env missing in .env.local");
  }

  const supabase = createClient(url, key);
  const seeds = allTemplateResumeSeeds();

  const { error: deleteError } = await supabase
    .from("resumes")
    .delete()
    .eq("user_id", userId);

  if (deleteError) {
    throw new Error(deleteError.message);
  }

  const { data, error } = await supabase
    .from("resumes")
    .insert(
      seeds.map((sample) => ({
        user_id: userId,
        title: `E2E Audit · ${sample.templateId}`,
        template_id: sample.templateId,
        content: sample.content,
      })),
    )
    .select("id, template_id, title");

  if (error || !data) {
    throw new Error(error?.message ?? "Resume insert failed");
  }

  return data.map((row) => ({
    id: row.id,
    templateId: row.template_id,
    title: row.title,
  }));
}

export async function getUserIdFromSession(
  email: string,
  password: string,
): Promise<string> {
  const { url, key, ready } = supabasePublicEnv();
  if (!ready || !url || !key) {
    throw new Error("Supabase env missing in .env.local");
  }

  const supabase = createClient(url, key);
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    throw new Error(error?.message ?? "Sign-in failed");
  }

  return data.user.id;
}