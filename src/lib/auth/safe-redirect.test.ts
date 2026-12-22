import { describe, expect, it } from "vitest";

import {
  appendQueryFlag,
  getSafeRedirectPath,
} from "@/lib/auth/safe-redirect";

describe("getSafeRedirectPath", () => {
  it("returns fallback for empty or unsafe values", () => {
    expect(getSafeRedirectPath(null)).toBe("/dashboard");
    expect(getSafeRedirectPath("")).toBe("/dashboard");
    expect(getSafeRedirectPath("https://evil.test")).toBe("/dashboard");
    expect(getSafeRedirectPath("//evil.test")).toBe("/dashboard");
    expect(getSafeRedirectPath("http://evil.test/path")).toBe("/dashboard");
  });

  it("allows same-app relative paths", () => {
    expect(getSafeRedirectPath("/profile")).toBe("/profile");
    expect(getSafeRedirectPath("/resumes/abc/edit")).toBe("/resumes/abc/edit");
    expect(getSafeRedirectPath("/dashboard?tab=1")).toBe("/dashboard?tab=1");
  });

  it("blocks auth form paths and prefixes", () => {
    expect(getSafeRedirectPath("/login")).toBe("/dashboard");
    expect(getSafeRedirectPath("/register")).toBe("/dashboard");
    expect(getSafeRedirectPath("/login/phishing")).toBe("/dashboard");
    expect(getSafeRedirectPath("/register/step-2")).toBe("/dashboard");
    expect(getSafeRedirectPath("/%2Flogin")).toBe("/dashboard");
  });
});

describe("appendQueryFlag", () => {
  it("adds query params preserving hash", () => {
    expect(appendQueryFlag("/dashboard", "warning", "profile_sync")).toBe(
      "/dashboard?warning=profile_sync",
    );
    expect(
      appendQueryFlag("/dash?x=1#section", "warning", "profile_sync"),
    ).toBe("/dash?x=1&warning=profile_sync#section");
  });
});