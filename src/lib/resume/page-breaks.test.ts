// @vitest-environment happy-dom

import { describe, expect, it } from "vitest";

import {
  FULL_BLEED_CONTINUATION_PAD_BOTTOM,
  FULL_BLEED_CONTINUATION_PAD_TOP,
  PAGE_PAD_TOP,
  SHEET_PADDING_PX,
} from "@/lib/resume/layout";
import { padTopForPage, paginateResume } from "@/lib/resume/page-breaks";

describe("padTopForPage", () => {
  it("uses sheet padding on the first page", () => {
    const root = document.createElement("div");
    root.style.paddingTop = `${SHEET_PADDING_PX}px`;
    document.body.appendChild(root);
    expect(padTopForPage(0, root)).toBe(SHEET_PADDING_PX);
    root.remove();
  });

  it("falls back to layout padding on continuation pages without inset", () => {
    const root = document.createElement("div");
    expect(padTopForPage(1, root)).toBe(PAGE_PAD_TOP);
  });

  it("uses continuation inset for full-bleed sheets", () => {
    const root = document.createElement("div");
    root.dataset.resumeFullBleed = "true";
    expect(padTopForPage(0, root)).toBe(0);
    expect(padTopForPage(2, root)).toBe(FULL_BLEED_CONTINUATION_PAD_TOP);
    expect(FULL_BLEED_CONTINUATION_PAD_BOTTOM).toBe(32);
  });
});

describe("paginateResume", () => {
  it("returns one page for short content", () => {
    const root = document.createElement("div");
    root.style.paddingTop = `${SHEET_PADDING_PX}px`;
    root.style.paddingBottom = `${SHEET_PADDING_PX}px`;
    root.dataset.resumeFamily = "classic";

    const block = document.createElement("p");
    block.dataset.resumeBlock = "";
    block.textContent = "Short resume body.";
    root.appendChild(block);
    document.body.appendChild(root);

    const pageHeight = 400;
    const pages = paginateResume(root, pageHeight);
    expect(pages).toBe(1);
    expect(root.style.minHeight).toBe(`${pageHeight}px`);

    root.remove();
  });

});