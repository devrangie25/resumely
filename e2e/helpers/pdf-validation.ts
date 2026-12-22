import { expect } from "@playwright/test";

/**
 * Resumely PDFs are rasterized (html-to-image + jsPDF), so text is not reliably
 * searchable in the byte stream. Lifecycle specs assert copy on the preview DOM
 * and use these checks for file integrity and page count.
 */
const MIN_PDF_BYTES = 5_000;

export function assertValidPdfBuffer(buffer: Buffer) {
  expect(buffer.subarray(0, 4).toString("ascii")).toBe("%PDF");
  expect(buffer.length).toBeGreaterThan(MIN_PDF_BYTES);
}

/** Best-effort page count from PDF trailer (/Count or /Type /Page tokens). */
export function countPdfPages(buffer: Buffer): number {
  const latin = buffer.toString("latin1");
  const countMatch = latin.match(/\/Type\s*\/Pages[\s\S]*?\/Count\s+(\d+)/);
  if (countMatch) {
    return Number.parseInt(countMatch[1], 10);
  }
  const pageTokens = latin.match(/\/Type\s*\/Page(?!s)/g);
  return pageTokens?.length ?? 1;
}