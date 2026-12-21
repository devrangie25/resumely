/**
 * Resume lifecycle E2E (scenarios A–G).
 *
 * PDF validation: files must start with `%PDF`, exceed 5 KB, and page count is
 * parsed from PDF structure. Content is rasterized in the PDF pipeline
 * (html-to-image + jsPDF), so searchable text is not asserted in the binary;
 * scenario E checks the preview DOM after edit, then downloads a valid PDF.
 */
import { expect, test, type Page } from "@playwright/test";

import {
  basicMinimalContent,
  editMarkerContent,
  longMultipageContent,
  longWrappingContent,
  sparseEmptySectionsContent,
} from "./fixtures/resume-lifecycle-content";
import { authenticateForLifecycle, type LifecycleAuth } from "./helpers/lifecycle-auth";
import { supabasePublicEnv } from "./helpers/load-env";
import {
  assertValidPdfBuffer,
  countPdfPages,
} from "./helpers/pdf-validation";
import {
  readPreviewOverflow,
  readPreviewPageCount,
} from "./helpers/preview-metrics";
import {
  chooseFirstCarouselDesign,
  createBlankResumeFromDashboard,
  downloadPdfBuffer,
  fillPersonalFullName,
  openPreviewFromEditor,
  selectTemplateFamily,
  waitForAutosave,
} from "./helpers/resume-ui";
import {
  clearResumesForUser,
  insertResumeForUser,
} from "./helpers/seed-resume";

async function requireAuth(page: Page): Promise<LifecycleAuth> {
  const { ready } = supabasePublicEnv();
  if (!ready) {
    test.skip(true, "Configure .env.local with local Supabase (see e2e/README.md).");
    throw new Error("unreachable after test.skip");
  }

  const auth = await authenticateForLifecycle(page);
  if (!auth) {
    test.skip(
      true,
      "Need local Supabase (register → dashboard) or dev login with pages@resumely.local. See e2e/README.md.",
    );
    throw new Error("unreachable after test.skip");
  }

  if (auth.via === "dev-login") {
    await clearResumesForUser(auth.userId, {
      email: auth.email,
      password: auth.password,
    });
  }

  return auth;
}

function creds(auth: LifecycleAuth) {
  return { email: auth.email, password: auth.password };
}

test.describe("resume lifecycle", () => {
  test.describe.configure({ mode: "serial", timeout: 8 * 60_000 });

  test("A — basic resume with minimal fields exports a valid PDF", async ({
    page,
  }) => {
    await requireAuth(page);
    await createBlankResumeFromDashboard(page);
    await fillPersonalFullName(page, basicMinimalContent.personal.fullName);
    await waitForAutosave(page);
    await openPreviewFromEditor(page);

    await expect(
      page
        .getByRole("article")
        .getByRole("heading", { name: basicMinimalContent.personal.fullName }),
    ).toBeVisible({ timeout: 15_000 });

    const buffer = await downloadPdfBuffer(page);
    assertValidPdfBuffer(buffer);
    expect(countPdfPages(buffer)).toBeGreaterThanOrEqual(1);
  });

  test("B — long multipage resume reaches multiple preview pages", async ({
    page,
  }) => {
    const auth = await requireAuth(page);
    const resume = await insertResumeForUser(
      auth.userId,
      {
        title: "E2E Multipage",
        templateId: "classic",
        content: longMultipageContent(),
      },
      creds(auth),
    );

    await page.goto(`/resumes/${resume.id}/preview`);
    const previewPages = await readPreviewPageCount(page);
    expect(previewPages).toBeGreaterThanOrEqual(2);

    const buffer = await downloadPdfBuffer(page);
    assertValidPdfBuffer(buffer);
    expect(countPdfPages(buffer)).toBeGreaterThanOrEqual(2);
  });

  test("C — minimal info hides empty sections without layout blowups", async ({
    page,
  }) => {
    const auth = await requireAuth(page);
    const resume = await insertResumeForUser(
      auth.userId,
      {
        title: "E2E Sparse",
        templateId: "minimal",
        content: sparseEmptySectionsContent,
      },
      creds(auth),
    );

    await page.goto(`/resumes/${resume.id}/preview`);
    await expect(
      page.getByRole("article").getByRole("heading", { name: "Sparse Sections" }).first(),
    ).toBeVisible();
    await expect(
      page.getByRole("article").getByRole("heading", { name: /experience/i }),
    ).toHaveCount(0);

    const overflow = await readPreviewOverflow(page);
    expect(overflow).toBe(false);

    const buffer = await downloadPdfBuffer(page);
    assertValidPdfBuffer(buffer);
  });

  test("D — long text wrapping stays within preview width", async ({ page }) => {
    const auth = await requireAuth(page);
    const resume = await insertResumeForUser(
      auth.userId,
      {
        title: "E2E Long wrap",
        templateId: "classic",
        content: longWrappingContent(),
      },
      creds(auth),
    );

    await page.goto(`/resumes/${resume.id}/preview`);
    await expect(
      page.getByRole("article").getByText(/WRAPTEST/).first(),
    ).toBeVisible();

    const wrappedLines = await page.evaluate(() => {
      const paragraph = document.querySelector("main article p");
      if (!(paragraph instanceof HTMLElement)) return 0;
      const lineHeight = Number.parseFloat(getComputedStyle(paragraph).lineHeight);
      if (!lineHeight) return 0;
      return Math.round(paragraph.clientHeight / lineHeight);
    });
    expect(wrappedLines).toBeGreaterThan(2);

    const buffer = await downloadPdfBuffer(page);
    assertValidPdfBuffer(buffer);
  });

  test("E — editing existing resume updates preview before PDF download", async ({
    page,
  }) => {
    const auth = await requireAuth(page);
    const oldMarker = "E2E-MARKER-OLD";
    const newMarker = "E2E-MARKER-NEW";
    const resume = await insertResumeForUser(
      auth.userId,
      {
        title: "E2E Edit marker",
        templateId: "classic",
        content: editMarkerContent(oldMarker),
      },
      creds(auth),
    );

    await page.goto(`/resumes/${resume.id}/edit`);
    await fillPersonalFullName(page, newMarker);
    await page.getByRole("button", { name: "Professional summary" }).click();
    await page
      .locator("textarea")
      .filter({ hasText: /Marker summary/ })
      .fill(`Updated summary ${newMarker}`);
    await waitForAutosave(page);
    await openPreviewFromEditor(page);

    await expect(
      page.getByRole("article").getByRole("heading", { name: newMarker }),
    ).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole("article").getByText(oldMarker)).toHaveCount(0);

    const buffer = await downloadPdfBuffer(page);
    assertValidPdfBuffer(buffer);
  });

  test("F — template switching across classic, modern, and minimal families", async ({
    page,
  }) => {
    const auth = await requireAuth(page);
    const resume = await insertResumeForUser(
      auth.userId,
      {
        title: "E2E Template switch",
        templateId: "classic",
        content: basicMinimalContent,
      },
      creds(auth),
    );

    await page.goto(`/resumes/${resume.id}/edit`);
    await expect(page.getByText(/Using Traditional/i)).toBeVisible();

    await selectTemplateFamily(page, "modern");
    await chooseFirstCarouselDesign(page);
    await waitForAutosave(page);
    await expect(page.getByText(/Using Slate/i)).toBeVisible();

    await selectTemplateFamily(page, "minimal");
    await chooseFirstCarouselDesign(page);
    await waitForAutosave(page);
    await expect(page.getByText(/Using Air/i)).toBeVisible();

    await openPreviewFromEditor(page);
    const buffer = await downloadPdfBuffer(page);
    assertValidPdfBuffer(buffer);
  });

  test("G — preview page labels match downloaded PDF page count", async ({
    page,
  }) => {
    const auth = await requireAuth(page);
    const resume = await insertResumeForUser(
      auth.userId,
      {
        title: "E2E Page labels",
        templateId: "classic",
        content: longMultipageContent(),
      },
      creds(auth),
    );

    await page.goto(`/resumes/${resume.id}/preview`);
    const previewPages = await readPreviewPageCount(page);
    expect(previewPages).toBeGreaterThanOrEqual(2);

    const buffer = await downloadPdfBuffer(page);
    assertValidPdfBuffer(buffer);
    expect(countPdfPages(buffer)).toBe(previewPages);
  });
});