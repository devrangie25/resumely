import { describe, expect, it } from "vitest";

import { getInitials } from "@/lib/admin/initials";

describe("getInitials", () => {
  it("uses the first letters of a two-word name", () => {
    expect(getInitials("Dev Rangi")).toBe("DR");
  });

  it("falls back to the email local part", () => {
    expect(getInitials(null, "juan@example.com")).toBe("JU");
  });
});
