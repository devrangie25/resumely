import { describe, expect, it } from "vitest";

import { getPasswordStrength } from "@/lib/auth/password-strength";

describe("getPasswordStrength", () => {
  it("returns zero score for empty password", () => {
    expect(getPasswordStrength("")).toEqual({ score: 0, label: "Too weak" });
  });

  it("rates longer mixed passwords higher", () => {
    expect(getPasswordStrength("abc123").score).toBeLessThan(
      getPasswordStrength("Abc123!longer").score,
    );
  });
});