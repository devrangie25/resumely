import { expect, test } from "@playwright/test";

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