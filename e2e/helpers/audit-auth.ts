import type { Page } from "@playwright/test";

import { loadEnvLocal } from "./load-env";
import { getUserIdFromSession } from "./seed-template-resumes";

export type AuditAuth = {
  email: string;
  password: string;
  userId: string;
  via: "register" | "dev-login";
};

const AUDIT_PASSWORD = "e2e-audit-pass-12";

export function auditAccountEmail() {
  return `e2e.audit.${Date.now()}@resumely.local`;
}

/**
 * Prefer a brand-new account via /register (local Supabase, confirmations off).
 * Falls back to dev login when registration cannot complete (e.g. hosted Auth rules).
 */
export async function authenticateForLayoutAudit(
  page: Page,
): Promise<AuditAuth | null> {
  const email = auditAccountEmail();
  const fullName = "E2E Layout Audit";

  await page.goto("/register");
  await page.getByLabel("Full name").fill(fullName);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(AUDIT_PASSWORD);
  await page.getByRole("button", { name: "Create account" }).click();

  const reachedDashboard = await page
    .waitForURL(/\/dashboard/, { timeout: 20_000 })
    .then(() => true)
    .catch(() => false);

  if (reachedDashboard) {
    try {
      const userId = await getUserIdFromSession(email, AUDIT_PASSWORD);
      return { email, password: AUDIT_PASSWORD, userId, via: "register" };
    } catch {
      return null;
    }
  }

  const env = loadEnvLocal();
  if (env.NEXT_PUBLIC_ENABLE_DEV_LOGIN !== "true") {
    return null;
  }

  const devEmail = env.NEXT_PUBLIC_DEV_LOGIN_EMAIL ?? "dev@resumely.local";
  const devPassword = env.NEXT_PUBLIC_DEV_LOGIN_PASSWORD ?? "devpassword123";

  await page.goto("/login");
  const devButton = page.getByRole("button", { name: "Continue as Dev" });
  if (!(await devButton.isVisible())) {
    return null;
  }

  await devButton.click();
  const devDashboard = await page
    .waitForURL(/\/dashboard/, { timeout: 20_000 })
    .then(() => true)
    .catch(() => false);

  if (!devDashboard) {
    return null;
  }

  try {
    const userId = await getUserIdFromSession(devEmail, devPassword);
    return {
      email: devEmail,
      password: devPassword,
      userId,
      via: "dev-login",
    };
  } catch {
    return null;
  }
}