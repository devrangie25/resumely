import { describe, expect, it } from "vitest";

import {
  PRIVACY_POLICY_SECTIONS,
  privacyPolicyTocItems,
} from "@/lib/legal/privacy-policy";

describe("privacy policy content", () => {
  it("has unique section ids aligned with the table of contents", () => {
    const ids = PRIVACY_POLICY_SECTIONS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(privacyPolicyTocItems().map((item) => item.id)).toEqual(ids);
  });

  it("includes a contact section", () => {
    expect(PRIVACY_POLICY_SECTIONS.some((s) => s.id === "contact")).toBe(true);
  });
});