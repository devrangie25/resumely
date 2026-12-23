import { describe, expect, it } from "vitest";

import {
  TERMS_OF_USE_SECTIONS,
  termsOfUseTocItems,
} from "@/lib/legal/terms-of-use";

describe("terms of use content", () => {
  it("has unique section ids aligned with the table of contents", () => {
    const ids = TERMS_OF_USE_SECTIONS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(termsOfUseTocItems().map((item) => item.id)).toEqual(ids);
  });

  it("includes a contact section", () => {
    expect(TERMS_OF_USE_SECTIONS.some((s) => s.id === "contact")).toBe(true);
  });
});