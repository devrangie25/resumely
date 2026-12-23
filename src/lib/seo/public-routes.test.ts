import { afterEach, describe, expect, it } from "vitest";

import {
  getIndexablePublicPathsForSitemap,
  INDEXABLE_PUBLIC_PATHS,
  isIndexablePublicPath,
} from "@/lib/seo/public-routes";
import { getSiteUrl } from "@/lib/seo/site";

describe("isIndexablePublicPath", () => {
  it("includes marketing and auth entry routes", () => {
    for (const path of INDEXABLE_PUBLIC_PATHS) {
      expect(isIndexablePublicPath(path)).toBe(true);
    }
    expect(isIndexablePublicPath("/dashboard")).toBe(false);
    expect(isIndexablePublicPath("/guest")).toBe(false);
    expect(isIndexablePublicPath("/resumes/abc")).toBe(false);
  });
});

describe("getIndexablePublicPathsForSitemap", () => {
  const prevPrivacy = process.env.PRIVACY_CONTACT_EMAIL;
  const prevPublic = process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL;

  afterEach(() => {
    process.env.PRIVACY_CONTACT_EMAIL = prevPrivacy;
    process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL = prevPublic;
  });

  it("omits legal pages until a contact email is configured", () => {
    delete process.env.PRIVACY_CONTACT_EMAIL;
    delete process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL;
    expect(getIndexablePublicPathsForSitemap()).not.toContain("/privacy");
    expect(getIndexablePublicPathsForSitemap()).not.toContain("/terms");

    process.env.PRIVACY_CONTACT_EMAIL = "privacy@resumely.test";
    expect(getIndexablePublicPathsForSitemap()).toContain("/privacy");
    expect(getIndexablePublicPathsForSitemap()).toContain("/terms");
  });
});

describe("getSiteUrl", () => {
  it("strips trailing slashes and adds https for bare hosts", () => {
    const previous = process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_SITE_URL = "https://getresumely.app/";
    expect(getSiteUrl()).toBe("https://getresumely.app");
    process.env.NEXT_PUBLIC_SITE_URL = previous;
  });
});