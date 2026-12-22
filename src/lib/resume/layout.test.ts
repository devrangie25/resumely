import { describe, expect, it } from "vitest";

import {
  PAGE_HEIGHT_MM,
  PAGE_PAD_BOTTOM,
  PAGE_PAD_TOP,
  PAGE_WIDTH_MM,
  SHEET_PADDING_PX,
} from "@/lib/resume/layout";

describe("resume layout constants", () => {
  it("uses A4 dimensions", () => {
    expect(PAGE_WIDTH_MM).toBe(210);
    expect(PAGE_HEIGHT_MM).toBe(297);
  });

  it("aligns sheet padding with continuation page insets", () => {
    expect(SHEET_PADDING_PX).toBe(40);
    expect(PAGE_PAD_TOP).toBe(SHEET_PADDING_PX);
    expect(PAGE_PAD_BOTTOM).toBe(SHEET_PADDING_PX);
  });
});