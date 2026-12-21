import type { Page } from "@playwright/test";

import { auditAccountEmail } from "./audit-auth";
import { loadEnvLocal } from "./load-env";
import { getUserIdFromSession } from "./seed-template-resumes";

export type LifecycleAuth = {
  email: string;
  password: string;
  userId: string;
  via: "register" | "dev-login";
};

const REGISTER_PASSWORD = "e2e-lifecycle-pass-12";

/** Dev-login fallback prefers `pages@resumely.local` when env does not override. */
export function lifecycleDevCredentials() {
  const env = loadEnvLocal();
  const email = env.NEXT_PUBLIC_DEV_LOGIN_EMAIL ?? "pages@resumely.local";
  const password = env.NEXT_PUBLIC_DEV_LOGIN_PASSWORD ?? "devpassword123";
  return { email, password };
}

/**
 * Same strategy as `authenticateForLayoutAudit`: register a fresh account when
 * local Supabase allows it; otherwise use Continue as Dev with lifecycle dev creds.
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

  if (reachedDashboard) {
    try {
      const userId = await getUserIdFromSession(email, REGISTER_PASSWORD);
      return { email, password: REGISTER_PASSWORD, userId, via: "register" };
    } catch {
      return null;
    }
  }

  const env = loadEnvLocal();
  if (env.NEXT_PUBLIC_ENABLE_DEV_LOGIN !== "true") {
    return null;
  }

  const { email: devEmail, password: devPassword } = lifecycleDevCredentials();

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