import type { Page } from "@playwright/test";

import { auditAccountEmail } from "./audit-auth";
import { getUserIdFromSession } from "./seed-template-resumes";

export type LifecycleAuth = {
  email: string;
  password: string;
  userId: string;
  via: "register";
};

const REGISTER_PASSWORD = "e2e-lifecycle-pass-12";

/**
 * Register a fresh account via /register (local Supabase, email confirmations off).
 */
export async function authenticateForLifecycle(
  page: Page,
): Promise<LifecycleAuth | null> {
  const email = auditAccountEmail();
  const fullName = "E2E Resume Lifecycle";

  await page.goto("/register");
  await page.getByLabel("Full name").fill(fullName);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(REGISTER_PASSWORD);
  await page.getByRole("button", { name: "Create account" }).click();

  const reachedDashboard = await page
    .waitForURL(/\/dashboard/, { timeout: 20_000 })
    .then(() => true)
    .catch(() => false);

  if (!reachedDashboard) {
    return null;
  }

  try {
    const userId = await getUserIdFromSession(email, REGISTER_PASSWORD);
    return { email, password: REGISTER_PASSWORD, userId, via: "register" };
  } catch {
    return null;
  }
}