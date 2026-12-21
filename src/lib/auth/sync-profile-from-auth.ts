import type { SupabaseClient, User } from "@supabase/supabase-js";

import {
  extractAuthProfile,
  mergeAuthIntoProfile,
} from "@/lib/auth/oauth-profile";
import type { Database } from "@/lib/supabase/database.types";

type ServerClient = SupabaseClient<Database>;

export async function syncProfileFromAuth(
  supabase: ServerClient,
  user: User,
): Promise<{ error: string | null }> {
  const { data: existing, error: selectError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (selectError) {
    return { error: selectError.message };
  }

  const authProfile = extractAuthProfile(user);
  const patch = mergeAuthIntoProfile(existing, authProfile);

  if (!existing || Object.keys(patch).length === 0) {
    return { error: null };
  }

  const { error: updateError } = await supabase
    .from("profiles")
    .update(patch)
    .eq("id", user.id);

  return { error: updateError?.message ?? null };
}