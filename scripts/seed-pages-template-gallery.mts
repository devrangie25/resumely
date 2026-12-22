/**
 * Wipe and re-seed one multipage resume per template variant (22) for a gallery account.
 *
 * Usage (credentials via env — do not commit passwords):
 *   PAGES_GALLERY_EMAIL=pages@resumely.local \
 *   PAGES_GALLERY_PASSWORD='…' \
 *   npx tsx scripts/seed-pages-template-gallery.mts
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";

import { createClient } from "@supabase/supabase-js";

import { allTemplateResumeSeeds } from "../e2e/fixtures/all-template-resumes";
import {
  TEMPLATE_IDS,
  getTemplateDisplayLabel,
  type TemplateId,
} from "../src/lib/resume/schema";

function loadEnv(path: string) {
  const values: Record<string, string> = {};
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const index = trimmed.indexOf("=");
    values[trimmed.slice(0, index)] = trimmed.slice(index + 1);
  }
  return values;
}

const env = loadEnv(".env.local");
const email =
  process.env.PAGES_GALLERY_EMAIL ??
  process.env.E2E_GALLERY_EMAIL ??
  "pages@resumely.local";
const password =
  process.env.PAGES_GALLERY_PASSWORD ?? process.env.E2E_GALLERY_PASSWORD;

if (!password) {
  console.error(
    "Set PAGES_GALLERY_PASSWORD or E2E_GALLERY_PASSWORD (and optionally PAGES_GALLERY_EMAIL).",
  );
  process.exit(1);
}

const url = env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_* in .env.local");
  process.exit(1);
}

const supabase = createClient(url, key);
const { data: auth, error: authError } = await supabase.auth.signInWithPassword({
  email,
  password,
});

if (authError || !auth.user) {
  console.error(authError?.message ?? "Sign-in failed.");
  process.exit(1);
}

const userId = auth.user.id;
const { error: deleteError } = await supabase
  .from("resumes")
  .delete()
  .eq("user_id", userId);

if (deleteError) {
  console.error(deleteError.message);
  process.exit(1);
}

const seeds = allTemplateResumeSeeds();
if (seeds.length !== TEMPLATE_IDS.length) {
  console.error(`Expected ${TEMPLATE_IDS.length} seeds, got ${seeds.length}`);
  process.exit(1);
}

const { data, error } = await supabase
  .from("resumes")
  .insert(
    seeds.map((sample) => ({
      user_id: userId,
      title: `Gallery · ${getTemplateDisplayLabel(sample.templateId)}`,
      template_id: sample.templateId,
      content: sample.content,
    })),
  )
  .select("id, title, template_id");

if (error || !data) {
  console.error(error?.message ?? "Insert failed.");
  process.exit(1);
}

const outDir = resolve(process.cwd(), "test-results", "pages-gallery");
mkdirSync(outDir, { recursive: true });

const manifest = {
  generatedAt: new Date().toISOString(),
  email,
  userId,
  count: data.length,
  resumes: data
    .map((row) => ({
      id: row.id,
      templateId: row.template_id as TemplateId,
      title: row.title,
    }))
    .sort((a, b) => a.templateId.localeCompare(b.templateId)),
};

writeFileSync(
  resolve(outDir, "manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

console.log(`Seeded ${data.length} resumes for ${email} (${userId})`);
console.log(`Manifest: ${resolve(outDir, "manifest.json")}`);
for (const row of manifest.resumes) {
  console.log(`${row.templateId}\t${row.id}\t${row.title}`);
}