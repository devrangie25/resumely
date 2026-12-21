import type { Page } from "@playwright/test";

export async function waitForPreviewReady(page: Page) {
  await page
    .getByRole("main")
    .locator(".shadow-lg")
    .first()
    .waitFor({ state: "visible", timeout: 30_000 });
}

/** Reads "Page N of M" labels from preview or editor paged preview. */
export async function readPreviewPageCount(page: Page): Promise<number> {
  await waitForPreviewReady(page);

  return page.evaluate(() => {
    const main = document.querySelector("main#main-content");
    const pageLabels = Array.from(main?.querySelectorAll("p") ?? [])
      .map((el) => el.textContent ?? "")
      .filter((text) => /^Page \d+ of \d+$/i.test(text.trim()));

    let pageCount = 1;
    const lastLabel = pageLabels.at(-1);
    if (lastLabel) {
      const match = lastLabel.match(/of (\d+)/i);
      if (match) pageCount = Number.parseInt(match[1], 10);
    }
    return pageCount;
  });
}

export async function readPreviewSheetOverflow(page: Page): Promise<boolean> {
  await waitForPreviewReady(page);

  return page.evaluate(() => {
    const main = document.querySelector("main#main-content");
    const sheets = Array.from(main?.querySelectorAll(".shadow-lg") ?? []);
    return sheets.some((el) => el.scrollWidth > el.clientWidth + 2);
  });
}

export async function readPreviewOverflow(page: Page): Promise<boolean> {
  const sheetOverflow = await readPreviewSheetOverflow(page);
  if (sheetOverflow) return true;

  return page.evaluate(() => {
    const main = document.querySelector("main#main-content");
    const heading = main?.querySelector("h1, h2, h3");
    return (
      heading instanceof HTMLElement &&
      heading.scrollHeight > heading.clientHeight + 2
    );
  });
}