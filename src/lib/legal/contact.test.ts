import { afterEach, describe, expect, it } from "vitest";

import {
  getPrivacyContactEmail,
  isPrivacyPolicyPublished,
  isTermsOfUsePublished,
} from "@/lib/legal/contact";

describe("privacy contact", () => {
  const prevPrivacy = process.env.PRIVACY_CONTACT_EMAIL;
  const prevPublic = process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL;

  afterEach(() => {
    process.env.PRIVACY_CONTACT_EMAIL = prevPrivacy;
    process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL = prevPublic;
  });

  it("prefers PRIVACY_CONTACT_EMAIL", () => {
    process.env.PRIVACY_CONTACT_EMAIL = " privacy@resumely.test ";
    process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL = "other@example.com";
    expect(getPrivacyContactEmail()).toBe("privacy@resumely.test");
    expect(isPrivacyPolicyPublished()).toBe(true);
    expect(isTermsOfUsePublished()).toBe(true);
  });

  it("returns null when unset", () => {
    delete process.env.PRIVACY_CONTACT_EMAIL;
    delete process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL;
    expect(getPrivacyContactEmail()).toBeNull();
    expect(isPrivacyPolicyPublished()).toBe(false);
    expect(isTermsOfUsePublished()).toBe(false);
  });
});