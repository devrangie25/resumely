/**
 * Download PDF for every resume on the pages gallery account.
 *
 *   PAGES_GALLERY_PASSWORD='…' \
 *   OUTPUT_DIR='/path/to/folder' \
 *   npx tsx scripts/download-pages-gallery-pdfs.mts
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { chromium } from "playwright";

import { loginGalleryAccount } from "../e2e/helpers/gallery-auth";
import { listResumesForUser } from "../e2e/helpers/list-user-resumes";
import { TEMPLATE_IDS } from "../src/lib/resume/schema";

const DEFAULT_OUT = "/Users/rangielaurente/Documents/Resumes Downloads";
const baseURL =
  process.env.PLAYWRIGHT_BASE_URL ??
  process.env.PAGES_GALLERY_BASE_URL ??
  "http://127.0.0.1:3000";

const email =
  process.env.PAGES_GALLERY_EMAIL ??
  process.env.E2E_GALLERY_EMAIL ??
  "pages@resumely.local";
const password =
  process.env.PAGES_GALLERY_PASSWORD ?? process.env.E2E_GALLERY_PASSWORD;

if (!password) {
  console.error("Set PAGES_GALLERY_PASSWORD or E2E_GALLERY_PASSWORD.");
  process.exit(1);
}

const outDir = resolve(process.env.OUTPUT_DIR ?? DEFAULT_OUT);
mkdirSync(outDir, { recursive: true });

function pdfFileName(templateId: string, title: string) {
  const safeTitle = title.replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim();
  const order = String(TEMPLATE_IDS.indexOf(templateId as (typeof TEMPLATE_IDS)[number]) + 1).padStart(2, "0");
  const prefix = order === "00" ? "99" : order;
  return `${prefix} — ${templateId} — ${safeTitle}.pdf`;
}

const credentials = { email, password };
const resumes = await listResumesForUser(credentials);

if (resumes.length !== TEMPLATE_IDS.length) {
  console.error(
    `Expected ${TEMPLATE_IDS.length} resumes, found ${resumes.length}. Run seed-pages-template-gallery.mts first.`,
  );
  process.exit(1);
}

const browser = await chromium.launch();
const context = await browser.newContext({ baseURL });
const page = await context.newPage();

await loginGalleryAccount(page, credentials);

const manifest: Array<{
  templateId: string;
  resumeId: string;
  title: string;
  fileName: string;
}> = [];

for (const templateId of TEMPLATE_IDS) {
  const resume = resumes.find((row) => row.templateId === templateId);
  if (!resume) {
    console.error(`Missing resume for template ${templateId}`);
    process.exit(1);
  }

  const fileName = pdfFileName(resume.templateId, resume.title);
  const filePath = resolve(outDir, fileName);

  await page.goto(`/resumes/${resume.id}/preview`);
  await page.getByRole("button", { name: "Download PDF" }).waitFor({
    timeout: 60_000,
  });

  const downloadPromise = page.waitForEvent("download", { timeout: 120_000 });
  await page.getByRole("button", { name: "Download PDF" }).click();
  const download = await downloadPromise;
  await download.saveAs(filePath);

  manifest.push({
    templateId: resume.templateId,
    resumeId: resume.id,
    title: resume.title,
    fileName,
  });
  console.log(`Saved ${fileName}`);
}

await browser.close();

writeFileSync(
  resolve(outDir, "gallery-manifest.json"),
  `${JSON.stringify({ generatedAt: new Date().toISOString(), email, count: manifest.length, files: manifest }, null, 2)}\n`,
);

console.log(`\nDone: ${manifest.length} PDFs in ${outDir}`);