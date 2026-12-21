import { describe, expect, it } from "vitest";

import { canImportResumeCount, parseGuestExportBundle } from "@/lib/guest/export";
import { emptyResumeContent } from "@/lib/resume/defaults";

describe("canImportResumeCount", () => {
  it("allows import when under limit", () => {
    expect(canImportResumeCount(0, 3).ok).toBe(true);
    expect(canImportResumeCount(2, 1).ok).toBe(true);
  });

  it("rejects import over limit", () => {
    const result = canImportResumeCount(2, 2);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toMatch(/3/);
    }
  });
});

describe("parseGuestExportBundle", () => {
  it("validates a minimal bundle", () => {
    const result = parseGuestExportBundle({
      version: 1,
      exportedAt: new Date().toISOString(),
      resumes: [
        {
          title: "My resume",
          templateId: "classic",
          content: emptyResumeContent(),
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid template", () => {
    const result = parseGuestExportBundle({
      version: 1,
      exportedAt: new Date().toISOString(),
      resumes: [
        {
          title: "x",
          templateId: "not-a-template",
          content: emptyResumeContent(),
        },
      ],
    });
    expect(result.success).toBe(false);
  });
});