import { describe, expect, it, afterEach } from "vitest";

import { isAdmin } from "@/lib/admin/auth";

const originalEmails = process.env.ADMIN_EMAILS;

afterEach(() => {
  if (originalEmails === undefined) {
    delete process.env.ADMIN_EMAILS;
  } else {
    process.env.ADMIN_EMAILS = originalEmails;
  }
});

describe("isAdmin", () => {
  it("rejects missing or invalid claims", () => {
    expect(isAdmin(null)).toBe(false);
    expect(isAdmin(undefined)).toBe(false);
  });

  it("accepts the admin role on app metadata", () => {
    expect(
      isAdmin({
        email: "person@example.com",
        app_metadata: { role: "admin" },
      }),
    ).toBe(true);
  });

  it("accepts allowlisted emails", () => {
    process.env.ADMIN_EMAILS = " Admin@Example.com , other@example.com ";

    expect(isAdmin({ email: "admin@example.com" })).toBe(true);
  });

  it("rejects non-admin users", () => {
    process.env.ADMIN_EMAILS = "admin@example.com";

    expect(isAdmin({ email: "person@example.com" })).toBe(false);
    expect(isAdmin({ app_metadata: { role: "user" } })).toBe(false);
    expect(isAdmin({ app_metadata: { role: "admin" } })).toBe(false);
  });
});