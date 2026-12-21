import { describe, expect, it } from "vitest";

import {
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

describe("getSiteUrl", () => {
  it("strips trailing slashes and adds https for bare hosts", () => {
    const previous = process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_SITE_URL = "https://resumely.app/";
    expect(getSiteUrl()).toBe("https://resumely.app");
    process.env.NEXT_PUBLIC_SITE_URL = previous;
  });
});