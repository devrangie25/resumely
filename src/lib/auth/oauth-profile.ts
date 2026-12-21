import type { User } from "@supabase/supabase-js";

import type { Database } from "@/lib/supabase/database.types";

export type OAuthProviderId = "google" | "github" | "email";

export type AuthProfilePatch = Pick<
  Database["public"]["Tables"]["profiles"]["Update"],
  "full_name" | "avatar_url" | "email" | "auth_provider"
>;

function readMetaString(
  metadata: Record<string, unknown> | undefined,
  keys: string[],
): string | null {
  if (!metadata) {
    return null;
  }
  for (const key of keys) {
    const value = metadata[key];
    if (typeof value === "string" && value.trim() !== "") {
      return value.trim();
    }
  }
  return null;
}

export function resolveAuthProvider(user: User): OAuthProviderId {
  const fromApp = user.app_metadata?.provider;
  if (
    fromApp === "google" ||
    fromApp === "github" ||
    fromApp === "email"
  ) {
    return fromApp;
  }

  const identityProvider = user.identities?.[0]?.provider;
  if (identityProvider === "google" || identityProvider === "github") {
    return identityProvider;
  }
  return "email";
}

export function extractAuthProfile(user: User): AuthProfilePatch {
  const meta = user.user_metadata as Record<string, unknown> | undefined;

  const fullName =
    readMetaString(meta, [
      "full_name",
      "name",
      "user_name",
      "preferred_username",
    ]) ?? null;

  const avatarUrl = readMetaString(meta, [
    "avatar_url",
    "picture",
    "avatar",
  ]);

  const email =
    typeof user.email === "string" && user.email.trim() !== ""
      ? user.email.trim()
      : null;

  return {
    full_name: fullName,
    avatar_url: avatarUrl,
    email,
    auth_provider: resolveAuthProvider(user),
  };
}

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

/**
 * Fills empty profile fields from auth data without overwriting user edits.
 */
export function mergeAuthIntoProfile(
  existing: ProfileRow | null,
  auth: AuthProfilePatch,
): AuthProfilePatch {
  const patch: AuthProfilePatch = {};

  if (!existing?.full_name?.trim() && auth.full_name) {
    patch.full_name = auth.full_name;
  }

  if (!existing?.avatar_url?.trim() && auth.avatar_url) {
    patch.avatar_url = auth.avatar_url;
  }

  if (!existing?.email?.trim() && auth.email) {
    patch.email = auth.email;
  }

  if (!existing?.auth_provider && auth.auth_provider) {
    patch.auth_provider = auth.auth_provider;
  }

  return patch;
}