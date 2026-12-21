import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { expect, test, type Page } from "@playwright/test";

import { TEMPLATE_IDS } from "../src/lib/resume/schema";
import { authenticateForLayoutAudit } from "./helpers/audit-auth";
import { seedAllTemplateResumesForUser } from "./helpers/seed-template-resumes";
import { supabasePublicEnv } from "./helpers/load-env";

const AUDIT_DIR = resolve(process.cwd(), "test-results", "template-audit");

type TemplateAuditRow = {
  templateId: string;
  resumeId: string;
  pageCount: number;
  previewOverflow: boolean;
  pdfBytes: number;
  pdfOk: boolean;
  previewScreenshot: string;
  notes: string[];
};

async function readPreviewMetrics(page: Page) {
  await page
    .getByRole("main")
    .locator(".shadow-lg")
    .first()
    .waitFor({ state: "visible", timeout: 30_000 });

  return page.evaluate(() => {
    const main = document.querySelector("main#main-content");
    const pageLabels = Array.from(
      main?.querySelectorAll("p") ?? [],
    )
      .map((el) => el.textContent ?? "")
      .filter((text) => /^Page \d+ of \d+$/i.test(text.trim()));

    let pageCount = 1;
    const lastLabel = pageLabels.at(-1);
    if (lastLabel) {
      const match = lastLabel.match(/of (\d+)/i);
      if (match) pageCount = Number.parseInt(match[1], 10);
    }

    const sheets = Array.from(main?.querySelectorAll(".shadow-lg") ?? []);
    const overflow = sheets.some(
      (el) => el.scrollWidth > el.clientWidth + 2,
    );

    const heading = main?.querySelector("h1, h2, h3");
    const clipped =
      heading instanceof HTMLElement &&
      heading.scrollHeight > heading.clientHeight + 2;

    return { pageCount, previewOverflow: overflow || clipped };
  });
}

function buildReport(
  rows: TemplateAuditRow[],
  email: string,
  via: "register" | "dev-login",
) {
  const lines = [
    "# Template layout audit (E2E)",
    "",
    `Generated: ${new Date().toISOString()}`,
    `Account: ${email} (${via === "register" ? "new registration" : "dev login; resumes cleared before seed"})`,
    "",
    "Artifacts: `test-results/template-audit/{templateId}/` (preview PNG + PDF).",
    "",
    "## Summary",
    "",
    "| Template | Pages | Preview overflow | PDF | Notes |",
    "|----------|------:|------------------|-----|-------|",
  ];

  for (const row of rows) {
    const flags: string[] = [];
    if (row.previewOverflow) flags.push("preview overflow");
    if (!row.pdfOk) flags.push("PDF failed");
    if (row.pageCount >= 3) flags.push(`${row.pageCount} pages`);
    const note =
      flags.length > 0 ? flags.join("; ") : row.notes.join("; ") || "OK";
    lines.push(
      `| \`${row.templateId}\` | ${row.pageCount} | ${row.previewOverflow ? "yes" : "no"} | ${row.pdfOk ? `${Math.round(row.pdfBytes / 1024)} KB` : "fail"} | ${note} |`,
    );
  }

  lines.push("");
  lines.push("## Manual review");
  lines.push("");
  lines.push(
    "Open the HTML report (`npm run test:e2e:report`) or compare PNG/PDF pairs per template. Prioritize templates flagged for overflow, very long page counts, or PDF generation failures.",
  );

  return lines.join("\n");
}

test.describe("template layout audit", () => {
  test.describe.configure({ mode: "serial", timeout: 15 * 60_000 });

  test("register, seed all templates, capture preview and PDF", async ({
    page,
  }) => {
    const { ready } = supabasePublicEnv();
    if (!ready) {
      test.skip(true, "Configure .env.local with local Supabase (see e2e/README.md).");
    }

    const auth = await authenticateForLayoutAudit(page);
    if (!auth) {
      test.skip(
        true,
        "Need working local Supabase (register → dashboard) or dev login. See e2e/README.md.",
      );
      return;
    }

    const { email, password, userId, via } = auth;

    if (via === "register") {
      await expect(
        page.getByRole("heading", { name: "No resumes yet" }),
      ).toBeVisible();
    }

    const seeded = await seedAllTemplateResumesForUser(userId, {
      email,
      password,
    });
    expect(seeded).toHaveLength(TEMPLATE_IDS.length);

    await page.reload();
    await expect(page.getByRole("heading", { name: /your resumes/i })).toBeVisible();

    mkdirSync(AUDIT_DIR, { recursive: true });
    const rows: TemplateAuditRow[] = [];

    for (const resume of seeded) {
      const templateDir = resolve(AUDIT_DIR, resume.templateId);
      mkdirSync(templateDir, { recursive: true });

      await page.goto(`/resumes/${resume.id}/preview`);
      await expect(
        page.getByRole("button", { name: "Download PDF" }),
      ).toBeVisible();

      const metrics = await readPreviewMetrics(page);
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

      const fs = await import("node:fs/promises");
      const stat = await fs.stat(pdfPath);
      const pdfOk = stat.size > 5_000;

      const notes: string[] = [];
      if (metrics.pageCount >= 3) {
        notes.push("Long multipage sample — check spacing and breaks");
      }

      rows.push({
        templateId: resume.templateId,
        resumeId: resume.id,
        pageCount: metrics.pageCount,
        previewOverflow: metrics.previewOverflow,
        pdfBytes: stat.size,
        pdfOk,
        previewScreenshot: previewPath,
        notes,
      });
    }

    writeFileSync(resolve(AUDIT_DIR, "report.md"), buildReport(rows, email, via));

    const pdfFailures = rows.filter((row) => !row.pdfOk);
    expect(
      pdfFailures.map((row) => row.templateId),
      `PDF generation failed for: ${pdfFailures.map((r) => r.templateId).join(", ")}`,
    ).toEqual([]);

    const overflowTemplates = rows
      .filter((row) => row.previewOverflow)
      .map((row) => row.templateId);
    test.info().attach("layout-audit-report", {
      body: buildReport(rows, email, via),
      contentType: "text/markdown",
    });
    if (overflowTemplates.length > 0) {
      test.info().annotations.push({
        type: "layout-review",
        description: `Preview overflow heuristics flagged: ${overflowTemplates.join(", ")}. See test-results/template-audit/report.md`,
      });
    }
  });
});