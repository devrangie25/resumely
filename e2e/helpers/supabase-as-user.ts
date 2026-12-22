import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { supabasePublicEnv } from "./load-env";

export type UserCredentials = {
  email: string;
  password: string;
};

export async function supabaseAsUser({
  email,
  password,
}: UserCredentials): Promise<SupabaseClient> {
  const { url, key, ready } = supabasePublicEnv();
  if (!ready || !url || !key) {
    throw new Error("Supabase env missing in .env.local");
  }

  const supabase = createClient(url, key);
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    throw new Error(error.message);
  }
  return supabase;
}