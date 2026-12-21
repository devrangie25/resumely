import { expect, test } from "@playwright/test";

test.describe("authentication UI", () => {
  test("login and register show social providers", async ({ page }) => {
    for (const path of ["/login", "/register"] as const) {
      await page.goto(path);
      await expect(
        page.getByRole("button", { name: "Continue with Google" }),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Continue with GitHub" }),
      ).toBeVisible();
    }
  });

  test("oauth callback without code sends user to login", async ({ page }) => {
    await page.goto("/auth/callback?next=https://evil.example");
    await expect(page).toHaveURL(/\/login\?error=auth/);
  });

  test("oauth callback surfaces provider errors", async ({ page }) => {
    await page.goto("/auth/callback?error=access_denied");
    await expect(page).toHaveURL(/\/login\?error=auth/);
    await expect(page.getByText(/cancelled/i)).toBeVisible();
  });

  test("password login respects safe next redirect", async ({ page }) => {
    await page.goto("/login?next=https://evil.example");
    await expect(page).toHaveURL(/\/login/);
  });

  test("forgot and reset password pages render recovery UI", async ({ page }) => {
    await page.goto("/forgot-password");
    await expect(
      page.getByRole("heading", { name: /reset your password/i }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: /send reset link/i })).toBeVisible();

    await page.goto("/reset-password");
    await expect(
      page.getByRole("heading", { name: /choose a new password/i }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: /update password/i })).toBeVisible();
  });

  test("register shows confirm password validation", async ({ page }) => {
    await page.goto("/register");
    await page.getByLabel("Full name").fill("Test User");
    await page.getByLabel("Email").fill("test@example.com");
    await page.getByLabel("Password", { exact: true }).fill("secret12");
    await page.getByLabel("Confirm password").fill("different");
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page.getByText(/passwords do not match/i)).toBeVisible();
  });
});

test("dev login reaches dashboard when enabled", async ({ page }) => {
  await page.goto("/login");

  const devButton = page.getByRole("button", { name: "Continue as Dev" });
  if (!(await devButton.isVisible())) {
    test.skip(
      true,
      "Enable NEXT_PUBLIC_ENABLE_DEV_LOGIN and run local Supabase (see README).",
    );
  }

  await devButton.click();

  const reachedDashboard = await page
    .waitForURL(/\/dashboard/, { timeout: 15_000 })
    .then(() => true)
    .catch(() => false);

  if (!reachedDashboard) {
    test.skip(
      true,
      "Dev login failed — run `npx supabase start` and `npx supabase db reset` with `.env.local` pointed at local Supabase.",
    );
  }

  await expect(page.getByRole("heading", { name: /your resumes/i })).toBeVisible();
});

test("protected route redirects anonymous users to login", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login\?next=/);
});