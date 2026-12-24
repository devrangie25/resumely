import { describe, expect, it } from "vitest";

import {
  formatResumeDateForStorage,
  formatResumeDateLabel,
  parseResumeDate,
} from "@/lib/resume/date-field";

describe("parseResumeDate", () => {
  it("parses ISO month values", () => {
    const date = parseResumeDate("2021-03");
    expect(date).toBeDefined();
    expect(formatResumeDateForStorage(date!)).toBe("Mar 2021");
  });

  it("parses year-only values", () => {
    const date = parseResumeDate("2018");
    expect(date).toBeDefined();
    expect(formatResumeDateForStorage(date!)).toBe("Jan 2018");
  });

  it("parses legacy month labels", () => {
    expect(parseResumeDate("Mar 2021")).toBeDefined();
  });

  it("returns undefined for invalid text", () => {
    expect(parseResumeDate("not a date")).toBeUndefined();
  });
});

describe("formatResumeDateLabel", () => {
  it("normalizes known values and keeps unknown text", () => {
    expect(formatResumeDateLabel("2022-06")).toBe("Jun 2022");
    expect(formatResumeDateLabel("Spring 2020")).toBe("Spring 2020");
  });
});