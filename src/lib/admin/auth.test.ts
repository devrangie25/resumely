import { afterEach, describe, expect, it } from "vitest";

import { isSuperAdmin } from "@/lib/admin/auth";

const originalEmails = process.env.SUPERADMIN_EMAILS;

afterEach(() => {
  if (originalEmails === undefined) {
    delete process.env.SUPERADMIN_EMAILS;
  } else {
    process.env.SUPERADMIN_EMAILS = originalEmails;
  }
});

describe("isSuperAdmin", () => {
  it("rejects missing claims", () => {
    expect(isSuperAdmin(null)).toBe(false);
    expect(isSuperAdmin(undefined)).toBe(false);
  });

  it("accepts the superadmin role on app metadata", () => {
    expect(
      isSuperAdmin({
        email: "person@example.com",
        app_metadata: { role: "superadmin" },
      }),
    ).toBe(true);
  });

  it("accepts an allowlisted email, ignoring case and surrounding space", () => {
    process.env.SUPERADMIN_EMAILS = " Admin@Example.com , other@example.com ";

    expect(isSuperAdmin({ email: "admin@example.com" })).toBe(true);
  });

  it("rejects everyone else", () => {
    process.env.SUPERADMIN_EMAILS = "admin@example.com";

    expect(isSuperAdmin({ email: "person@example.com" })).toBe(false);
    expect(isSuperAdmin({ app_metadata: { role: "user" } })).toBe(false);
  });
});
