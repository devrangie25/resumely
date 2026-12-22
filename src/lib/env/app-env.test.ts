import { afterEach, describe, expect, it, vi } from "vitest";

import { getAppEnv } from "@/lib/env/app-env";

const originalAppEnv = process.env.APP_ENV;
const originalNodeEnv = process.env.NODE_ENV;

afterEach(() => {
  if (originalAppEnv === undefined) {
    delete process.env.APP_ENV;
  } else {
    process.env.APP_ENV = originalAppEnv;
  }
  process.env.NODE_ENV = originalNodeEnv;
  vi.restoreAllMocks();
});

describe("getAppEnv", () => {
  it("returns each valid APP_ENV value", () => {
    process.env.NODE_ENV = "production";

    process.env.APP_ENV = "local";
    expect(getAppEnv()).toBe("local");

    process.env.APP_ENV = "staging";
    expect(getAppEnv()).toBe("staging");

    process.env.APP_ENV = "prod";
    expect(getAppEnv()).toBe("prod");
  });

  it("trims whitespace around APP_ENV", () => {
    process.env.NODE_ENV = "production";
    process.env.APP_ENV = "  staging  ";
    expect(getAppEnv()).toBe("staging");
  });

  it("defaults to local in development when APP_ENV is unset", () => {
    process.env.NODE_ENV = "development";
    delete process.env.APP_ENV;
    expect(getAppEnv()).toBe("local");
  });

  it("defaults to prod in production when APP_ENV is unset", () => {
    process.env.NODE_ENV = "production";
    delete process.env.APP_ENV;
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(getAppEnv()).toBe("prod");
    expect(warn).toHaveBeenCalled();
  });

  it("defaults to prod for invalid APP_ENV in production", () => {
    process.env.NODE_ENV = "production";
    process.env.APP_ENV = "production";
    expect(getAppEnv()).toBe("prod");
  });
});