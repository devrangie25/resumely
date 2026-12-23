/**
 * Push environment variables to the linked Vercel project (non-interactive).
 *
 * Usage:
 *   node --import tsx scripts/sync-vercel-env.mts preview  .env.staging
 *   node --import tsx scripts/sync-vercel-env.mts production .env.production
 *
 * Tier files are gitignored; copy from `.env.vercel.example` and fill secrets locally.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const VERCEL_ENV = {
  preview: "preview",
  production: "production",
} as const;

type VercelTarget = keyof typeof VERCEL_ENV;

const KEYS = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "APP_ENV",
  "NEXT_PUBLIC_SITE_URL",
  "SUPERADMIN_EMAILS",
  "PRIVACY_CONTACT_EMAIL",
  "RESEND_API_KEY",
  "RESEND_FROM_EMAIL",
  "NEXT_PUBLIC_GA_MEASUREMENT_ID",
  "NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION",
  "NEXT_PUBLIC_LEGAL_ENTITY_NAME",
] as const;

function parseEnvFile(path: string): Record<string, string> {
  const raw = readFileSync(path, "utf8");
  const out: Record<string, string> = {};
  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    out[key] = value;
  }
  return out;
}

function addVercelEnv(
  name: string,
  value: string,
  environment: string,
): void {
  if (!value) {
    console.log(`skip ${name} (empty)`);
    return;
  }
  const isPublic = name.startsWith("NEXT_PUBLIC_");
  const typeFlag = isPublic ? "--no-sensitive" : "--sensitive";
  console.log(`set ${name} → ${environment}`);
  execFileSync(
    "npx",
    [
      "vercel@latest",
      "env",
      "add",
      name,
      "--environment",
      environment,
      typeFlag,
      "--force",
      "--yes",
      "--non-interactive",
      "--value",
      value,
    ],
    { stdio: "inherit" },
  );
}

function main(): void {
  const target = process.argv[2] as VercelTarget | undefined;
  const fileArg = process.argv[3];
  if (!target || !(target in VERCEL_ENV)) {
    console.error(
      "Usage: node --import tsx scripts/sync-vercel-env.mts <preview|production> <env-file>",
    );
    process.exit(1);
  }
  if (!fileArg) {
    console.error("Missing env file path.");
    process.exit(1);
  }
  const envPath = resolve(fileArg);
  if (!existsSync(envPath)) {
    console.error(`Env file not found: ${envPath}`);
    process.exit(1);
  }

  const env = parseEnvFile(envPath);
  const vercelEnvironment = VERCEL_ENV[target];

  for (const key of KEYS) {
    addVercelEnv(key, env[key] ?? "", vercelEnvironment);
  }
}

main();