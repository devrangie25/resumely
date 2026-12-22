import type { Page } from "@playwright/test";

import { getUserIdFromSession } from "./seed-template-resumes";

export type AuditAuth = {
  email: string;
  password: string;
  userId: string;
  via: "register";
};

const AUDIT_PASSWORD = "e2e-audit-pass-12";

export function auditAccountEmail() {
  return `e2e.audit.${Date.now()}@resumely.local`;
}

/**
 * Register a brand-new account via /register (local Supabase, confirmations off).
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

  if (!reachedDashboard) {
    return null;
  }

  try {
    const userId = await getUserIdFromSession(email, AUDIT_PASSWORD);
    return { email, password: AUDIT_PASSWORD, userId, via: "register" };
  } catch {
    return null;
  }
}