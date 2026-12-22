import { expect, type Page } from "@playwright/test";

import { FAMILY_LABELS, type TemplateFamily } from "../../src/lib/resume/schema";

export async function createBlankResumeFromDashboard(page: Page) {
  await page.goto("/dashboard");
  await page.getByRole("button", { name: "Create resume" }).first().click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Create resume" })
    .click();
  await page.waitForURL(/\/resumes\/[^/]+\/edit/, { timeout: 30_000 });
}

export async function fillPersonalFullName(page: Page, fullName: string) {
  await page.getByRole("button", { name: "Personal information" }).click();
  const fullNameField = page
    .locator('[data-slot="accordion-item"]')
    .filter({
      has: page.getByRole("button", { name: "Personal information" }),
    })
    .locator('[data-slot="accordion-content"] input')
    .first();
  await fullNameField.fill(fullName);
}

export async function waitForAutosave(page: Page) {
  await expect(page.getByText("Saved", { exact: true })).toBeVisible({
    timeout: 20_000,
  });
}

export async function openPreviewFromEditor(page: Page) {
  const match = page.url().match(/\/resumes\/([^/]+)\/edit/);
  if (match?.[1]) {
    await page.goto(`/resumes/${match[1]}/preview`);
    return;
  }
  await page.getByRole("link", { name: "Full preview" }).click();
  await page.waitForURL(/\/preview/, { timeout: 30_000 });
}

export async function downloadPdfBuffer(page: Page): Promise<Buffer> {
  const { readFileSync } = await import("node:fs");
  const downloadPromise = page.waitForEvent("download", { timeout: 120_000 });
  await page.getByRole("button", { name: "Download PDF" }).click();
  const download = await downloadPromise;
  const path = await download.path();
  if (!path) {
    throw new Error("Download did not expose a temp path");
  }
  return readFileSync(path);
}

export async function selectTemplateFamily(page: Page, family: TemplateFamily) {
  await page.getByLabel("Template").click();
  await page.getByRole("option", { name: FAMILY_LABELS[family] }).click();
}

/** Picks the first visible design in the carousel for the active family. */
export async function chooseFirstCarouselDesign(page: Page) {
  const design = page
    .getByRole("main")
    .locator("button")
    .filter({ has: page.locator("[data-resume-sheet]") })
    .first();
  await design.waitFor({ state: "visible", timeout: 15_000 });
  await design.click();
}