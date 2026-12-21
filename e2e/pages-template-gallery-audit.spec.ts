import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { expect, test } from "@playwright/test";

import { TEMPLATE_IDS, getTemplateFamily, variantsForFamily } from "../src/lib/resume/schema";
import {
  galleryCredentialsFromEnv,
  loginGalleryAccount,
} from "./helpers/gallery-auth";
import { listResumesForUser } from "./helpers/list-user-resumes";
import { supabasePublicEnv } from "./helpers/load-env";
import {
  assertValidPdfBuffer,
  countPdfPages,
} from "./helpers/pdf-validation";
import { buildGalleryStatusReport } from "./helpers/gallery-status-report";
import { readPreviewLayoutIssues, readPreviewPageCount } from "./helpers/preview-metrics";

const AUDIT_DIR = resolve(process.cwd(), "test-results", "pages-gallery");
const STATUS_DOC = resolve(process.cwd(), "docs", "pages-template-gallery-status.md");

type GalleryAuditRow = {
  templateId: string;
  resumeId: string;
  pageCount: number;
  previewOverflow: boolean;
  orphanHeadings: number;
  modernEmptySidebarPages: number;
  pdfBytes: number;
  pdfOk: boolean;
  pdfPages: number;
};

function buildReport(rows: GalleryAuditRow[], email: string) {
  const lines = [
    "# Pages gallery audit (E2E)",
    "",
    `Generated: ${new Date().toISOString()}`,
    `Account: ${email}`,
    "",
    "Artifacts: `test-results/pages-gallery/{templateId}/` (preview PNG + PDF).",
    "",
    "## Summary",
    "",
    "| Template | Pages | Preview overflow | PDF pages | PDF | Notes |",
    "|----------|------:|------------------|----------:|-----|-------|",
  ];

  for (const row of rows) {
    const flags: string[] = [];
    if (row.previewOverflow) flags.push("preview overflow");
    if (row.orphanHeadings > 0) flags.push(`${row.orphanHeadings} orphan heading(s)`);
    if (row.modernEmptySidebarPages > 0) {
      flags.push(`sidebar column +${row.modernEmptySidebarPages}p`);
    }
    if (!row.pdfOk) flags.push("PDF failed");
    if (row.pageCount >= 3) flags.push(`${row.pageCount} preview pages`);
    if (row.pdfPages !== row.pageCount) {
      flags.push(`PDF pages ${row.pdfPages} vs preview ${row.pageCount}`);
    }
    const note = flags.length > 0 ? flags.join("; ") : "OK";
    lines.push(
      `| \`${row.templateId}\` | ${row.pageCount} | ${row.previewOverflow ? "yes" : "no"} | ${row.pdfPages} | ${row.pdfOk ? `${Math.round(row.pdfBytes / 1024)} KB` : "fail"} | ${note} |`,
    );
  }

  lines.push("");
  lines.push("## Families");
  lines.push("");
  for (const family of ["classic", "modern", "minimal"] as const) {
    const variants = variantsForFamily(family);
    const familyRows = rows.filter(
      (row) => getTemplateFamily(row.templateId) === family,
    );
    lines.push(
      `- **${family}**: ${familyRows.length}/${variants.length} variants audited`,
    );
  }

  return lines.join("\n");
}

test.describe("pages template gallery audit", () => {
  test.describe.configure({ mode: "serial", timeout: 20 * 60_000 });

  test("login, verify one resume per variant, capture preview and PDF", async ({
    page,
  }) => {
    const { ready } = supabasePublicEnv();
    if (!ready) {
      test.skip(true, "Configure .env.local with local Supabase.");
    }

    const creds = galleryCredentialsFromEnv();
    if (!creds) {
      test.skip(
        true,
        "Set E2E_GALLERY_EMAIL and E2E_GALLERY_PASSWORD (e.g. pages@resumely.local).",
      );
    }

    await loginGalleryAccount(page, creds);

    const resumes = await listResumesForUser(creds);
    expect(resumes).toHaveLength(TEMPLATE_IDS.length);

    const byTemplate = new Map(resumes.map((r) => [r.templateId, r]));
    for (const templateId of TEMPLATE_IDS) {
      expect(byTemplate.has(templateId), `missing resume for ${templateId}`).toBe(
        true,
      );
    }

    mkdirSync(AUDIT_DIR, { recursive: true });
    const rows: GalleryAuditRow[] = [];

    for (const templateId of TEMPLATE_IDS) {
      const resume = byTemplate.get(templateId)!;
      const templateDir = resolve(AUDIT_DIR, templateId);
      mkdirSync(templateDir, { recursive: true });

      await page.goto(`/resumes/${resume.id}/preview`);
      await expect(
        page.getByRole("button", { name: "Download PDF" }),
      ).toBeVisible();

      const pageCount = await readPreviewPageCount(page);
      const layout = await readPreviewLayoutIssues(page);
      const previewPath = resolve(templateDir, "preview.png");
      await page
        .getByRole("main")
        .screenshot({ path: previewPath, animations: "disabled" });

      const downloadPromise = page.waitForEvent("download", {
        timeout: 120_000,
      });
      await page.getByRole("button", { name: "Download PDF" }).click();
      const download = await downloadPromise;
      const pdfPath = resolve(templateDir, "download.pdf");
      await download.saveAs(pdfPath);

      const pdfBuffer = readFileSync(pdfPath);
      const pdfOk = pdfBuffer.length > 5_000;
      if (pdfOk) {
        assertValidPdfBuffer(pdfBuffer);
      }
      const pdfPages = pdfOk ? countPdfPages(pdfBuffer) : 0;

      rows.push({
        templateId,
        resumeId: resume.id,
        pageCount,
        previewOverflow: layout.overflow,
        orphanHeadings: layout.orphanHeadings,
        modernEmptySidebarPages: layout.modernEmptySidebarPages,
        pdfBytes: pdfBuffer.length,
        pdfOk,
        pdfPages,
      });
    }

    mkdirSync(resolve(process.cwd(), "docs"), { recursive: true });
    writeFileSync(
      STATUS_DOC,
      buildGalleryStatusReport(
        rows.map((row) => ({
          templateId: row.templateId,
          pageCount: row.pageCount,
          pdfPages: row.pdfPages,
          overflow: row.previewOverflow,
          orphanHeadings: row.orphanHeadings,
          modernEmptySidebarPages: row.modernEmptySidebarPages,
        })),
        creds.email,
      ),
    );

    writeFileSync(resolve(AUDIT_DIR, "report.md"), buildReport(rows, creds.email));

    test.info().attach("pages-gallery-report", {
      body: buildReport(rows, creds.email),
      contentType: "text/markdown",
    });

    const pdfFailures = rows.filter((row) => !row.pdfOk);
    expect(
      pdfFailures.map((row) => row.templateId),
      `PDF generation failed for: ${pdfFailures.map((r) => r.templateId).join(", ")}`,
    ).toEqual([]);

    const reviewFlags = rows
      .filter(
        (row) =>
          row.previewOverflow ||
          row.orphanHeadings > 0 ||
          row.pdfPages !== row.pageCount,
      )
      .map((row) => row.templateId);
    if (reviewFlags.length > 0) {
      test.info().annotations.push({
        type: "layout-review",
        description: `Manual review suggested: ${reviewFlags.join(", ")}. See test-results/pages-gallery/report.md`,
      });
    }
  });
});