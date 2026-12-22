import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export async function getConnectedIdentityProviders(): Promise<string[]> {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const providers = new Set<string>();
  for (const identity of user.identities ?? []) {
    providers.add(identity.provider);
  }
  return [...providers];
}