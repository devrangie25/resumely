import { expect, test } from "@playwright/test";

import { assertValidPdfBuffer } from "./helpers/pdf-validation";

test.describe("guest mode", () => {
  test("guest dashboard is public", async ({ page }) => {
    await page.goto("/guest");
    await expect(
      page.getByRole("heading", { name: /^my resumes$/i }),
    ).toBeVisible();
  });

  test("create resume, autosave, and restore after reload", async ({ page }) => {
    await page.goto("/guest");
    await page.getByRole("button", { name: "Create resume" }).first().click();
    await page.waitForURL(/\/guest\/resumes\/[^/]+\/edit/, { timeout: 30_000 });

    await page.getByRole("button", { name: "Personal information" }).click();
    const fullNameField = page
      .locator('[data-slot="accordion-item"]')
      .filter({
        has: page.getByRole("button", { name: "Personal information" }),
      })
      .locator('[data-slot="accordion-content"] input')
      .first();
    await fullNameField.fill("Guest Tester");

    await expect(page.getByText("Saved", { exact: true })).toBeVisible({
      timeout: 20_000,
    });

    await page.reload();
    await page.getByRole("button", { name: "Personal information" }).click();
    await expect(fullNameField).toHaveValue("Guest Tester");
  });

  test("resume limit of three", async ({ page }) => {
    await page.goto("/guest");
    for (let i = 0; i < 3; i += 1) {
      const create = page.getByRole("button", { name: "Create resume" }).first();
      if (await create.isDisabled()) {
        break;
      }
      await create.click();
      await page.waitForURL(/\/guest\/resumes\/[^/]+\/edit/, { timeout: 30_000 });
      await page.goto("/guest");
    }
    await expect(page.getByRole("button", { name: "Create resume" }).first()).toBeDisabled();
    await expect(page.getByText(/3 resumes on this device/i)).toBeVisible();
  });

  test("preview and download PDF", async ({ page }) => {
    await page.goto("/guest");
    await page.getByRole("button", { name: "Create resume" }).first().click();
    await page.waitForURL(/\/guest\/resumes\/[^/]+\/edit/);

    const match = page.url().match(/\/guest\/resumes\/([^/]+)\/edit/);
    const id = match?.[1];
    expect(id).toBeTruthy();

    await page.goto(`/guest/resumes/${id}/preview`);
    await expect(page.getByRole("button", { name: "Download PDF" })).toBeVisible();

    const downloadPromise = page.waitForEvent("download", { timeout: 120_000 });
    await page.getByRole("button", { name: "Download PDF" }).click();
    const download = await downloadPromise;
    const path = await download.path();
    expect(path).toBeTruthy();
    const { readFileSync } = await import("node:fs");
    const buffer = readFileSync(path!);
    assertValidPdfBuffer(buffer);
  });

  test("unauthenticated dashboard still requires login", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login/);
  });
});