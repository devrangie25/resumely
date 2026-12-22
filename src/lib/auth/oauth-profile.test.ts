import type { User } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";

import {
  extractAuthProfile,
  mergeAuthIntoProfile,
  resolveAuthProvider,
} from "@/lib/auth/oauth-profile";

function user(partial: Partial<User>): User {
  return {
    id: "user-1",
    app_metadata: {},
    user_metadata: {},
    aud: "authenticated",
    created_at: "",
    ...partial,
  } as User;
}

describe("resolveAuthProvider", () => {
  it("reads app_metadata provider", () => {
    expect(
      resolveAuthProvider(user({ app_metadata: { provider: "google" } })),
    ).toBe("google");
  });

  it("falls back to first identity", () => {
    expect(
      resolveAuthProvider(
        user({
          identities: [
            {
              provider: "github",
              id: "id-1",
              user_id: "user-1",
              identity_data: {},
              created_at: "",
              last_sign_in_at: "",
              updated_at: "",
            },
          ],
        }),
      ),
    ).toBe("github");
  });
});

describe("extractAuthProfile", () => {
  it("maps Google-style metadata", () => {
    const profile = extractAuthProfile(
      user({
        email: "a@example.com",
        app_metadata: { provider: "google" },
        user_metadata: {
          full_name: "Ada Lovelace",
          avatar_url: "https://cdn.test/a.jpg",
        },
      }),
    );
    expect(profile.full_name).toBe("Ada Lovelace");
    expect(profile.avatar_url).toBe("https://cdn.test/a.jpg");
    expect(profile.email).toBe("a@example.com");
    expect(profile.auth_provider).toBe("google");
  });

  it("uses picture for avatar when avatar_url is missing", () => {
    const profile = extractAuthProfile(
      user({
        user_metadata: { name: "Test", picture: "https://cdn.test/p.jpg" },
      }),
    );
    expect(profile.avatar_url).toBe("https://cdn.test/p.jpg");
    expect(profile.full_name).toBe("Test");
  });
});

describe("mergeAuthIntoProfile", () => {
  it("does not overwrite existing profile fields", () => {
    const patch = mergeAuthIntoProfile(
      {
        id: "1",
        full_name: "Custom Name",
        avatar_url: null,
        email: "saved@example.com",
        auth_provider: "email",
        created_at: "",
        updated_at: "",
        github: null,
        headline: null,
        linkedin: null,
        location: null,
        phone: null,
        resume_content: {},
        website: null,
      },
      {
        full_name: "OAuth Name",
        avatar_url: "https://cdn.test/x.jpg",
        email: "oauth@example.com",
        auth_provider: "google",
      },
    );
    expect(patch.full_name).toBeUndefined();
    expect(patch.email).toBeUndefined();
    expect(patch.avatar_url).toBe("https://cdn.test/x.jpg");
    expect(patch.auth_provider).toBeUndefined();
  });
});