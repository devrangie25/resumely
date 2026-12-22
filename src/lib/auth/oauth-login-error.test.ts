import { describe, expect, it } from "vitest";

import {
  loginMessageForOAuthReason,
  oauthErrorToLoginReason,
} from "@/lib/auth/oauth-login-error";

describe("oauth login errors", () => {
  it("maps known oauth error codes", () => {
    expect(oauthErrorToLoginReason("access_denied")).toBe("access_denied");
    expect(loginMessageForOAuthReason("access_denied")).toMatch(/cancelled/i);
  });

  it("uses generic copy for unknown reasons", () => {
    expect(oauthErrorToLoginReason("evil_payload")).toBe("unknown");
    expect(loginMessageForOAuthReason("unknown")).toMatch(/Sign-in failed/);
    expect(loginMessageForOAuthReason(null)).toMatch(/Sign-in failed/);
  });
});