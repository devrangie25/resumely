import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export function loadEnvLocal(): Record<string, string> {
  const path = resolve(process.cwd(), ".env.local");
  const values: Record<string, string> = {};
  try {
    for (const line of readFileSync(path, "utf8").split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
      const index = trimmed.indexOf("=");
      values[trimmed.slice(0, index)] = trimmed.slice(index + 1);
    }
  } catch {
    return {};
  }
  return values;
}

export function supabasePublicEnv() {
  const env = loadEnvLocal();
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return { url, key, ready: Boolean(url && key) };
}