import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { BRAND_ASSETS } from "@/lib/brand/assets";

const publicRoot = join(process.cwd(), "public");

describe("BRAND_ASSETS", () => {
  it("points at committed files under public/", () => {
    for (const path of [
      BRAND_ASSETS.logo.light,
      BRAND_ASSETS.logo.dark,
      BRAND_ASSETS.icon.light,
      BRAND_ASSETS.icon.dark,
      BRAND_ASSETS.favicon.light,
      BRAND_ASSETS.favicon.dark,
    ]) {
      expect(path.startsWith("/"), path).toBe(true);
      expect(existsSync(join(publicRoot, path.slice(1))), path).toBe(true);
    }
  });
});