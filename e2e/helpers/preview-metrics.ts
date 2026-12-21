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
  await waitForPreviewReady(page);

  return page.evaluate(() => {
    const main = document.querySelector("main#main-content");
    const windows = Array.from(main?.querySelectorAll<HTMLElement>(".shadow-lg") ?? []);
    return windows.some((win) => {
      const inner = win.firstElementChild;
      if (inner instanceof HTMLElement) {
        return inner.scrollWidth > win.clientWidth + 4;
      }
      return win.scrollWidth > win.clientWidth + 4;
    });
  });
}

export type PreviewLayoutIssues = {
  overflow: boolean;
  orphanHeadings: number;
  modernEmptySidebarPages: number;
};

/** Heuristics aligned with gallery layout defects (widows, sidebar paint). */
export async function readPreviewLayoutIssues(page: Page): Promise<PreviewLayoutIssues> {
  await waitForPreviewReady(page);
  const overflow = await readPreviewOverflow(page);

  const detail = await page.evaluate(() => {
    const main = document.querySelector("main#main-content");
    const sheet = main?.querySelector<HTMLElement>("[data-resume-sheet]");
    if (!sheet) {
      return { orphanHeadings: 0, modernEmptySidebarPages: 0 };
    }
    const pageLabels = Array.from(main?.querySelectorAll("p") ?? [])
      .map((el) => el.textContent ?? "")
      .filter((text) => /^Page \d+ of \d+$/i.test(text.trim()));
    let pages = 1;
    const lastLabel = pageLabels.at(-1);
    if (lastLabel) {
      const match = lastLabel.match(/of (\d+)/i);
      if (match) pages = Number.parseInt(match[1], 10);
    }
    const pageHeight = (sheet.scrollHeight || sheet.offsetHeight) / pages;

    let orphanHeadings = 0;
    for (const heading of sheet.querySelectorAll("h2, h3")) {
      if (!(heading instanceof HTMLElement)) continue;
      const section = heading.closest("[data-resume-block]");
      if (!section) continue;
      const leaves = [...section.querySelectorAll<HTMLElement>("[data-resume-block]")].filter(
        (node) => !node.querySelector("[data-resume-block]"),
      );
      if (!leaves.length) continue;
      const first = leaves[0];
      const headingTop =
        (heading.getBoundingClientRect().top - sheet.getBoundingClientRect().top) /
        (sheet.getBoundingClientRect().width / sheet.offsetWidth || 1);
      const firstTop =
        (first.getBoundingClientRect().top - sheet.getBoundingClientRect().top) /
        (sheet.getBoundingClientRect().width / sheet.offsetWidth || 1);
      const headingPage = Math.floor(Math.max(headingTop, 0) / pageHeight);
      const firstPage = Math.floor(Math.max(firstTop, 0) / pageHeight);
      if (headingPage < firstPage) orphanHeadings += 1;
    }

    let modernEmptySidebarPages = 0;
    const sidebar = sheet.querySelector<HTMLElement>(
      "[data-resume-sidebar-full], aside[data-resume-sidebar]",
    );
    if (sidebar && sheet.dataset.resumeFamily === "modern") {
      const sidebarBottom =
        (sidebar.getBoundingClientRect().bottom - sheet.getBoundingClientRect().top) /
        (sheet.getBoundingClientRect().width / sheet.offsetWidth || 1);
      const lastSidebarPage = Math.floor(Math.max(sidebarBottom - 1, 0) / pageHeight);
      modernEmptySidebarPages = Math.max(0, pages - 1 - lastSidebarPage);
    }

    return { orphanHeadings, modernEmptySidebarPages };
  });

  return { overflow, ...detail };
}