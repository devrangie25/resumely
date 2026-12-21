import type { Page } from "@playwright/test";

import { loadEnvLocal } from "./load-env";

export type GalleryCredentials = {
  email: string;
  password: string;
};

export function galleryCredentialsFromEnv(): GalleryCredentials | null {
  const env = loadEnvLocal();
  const email =
    process.env.E2E_GALLERY_EMAIL ??
    process.env.PAGES_GALLERY_EMAIL ??
    env.NEXT_PUBLIC_DEV_LOGIN_EMAIL ??
    "pages@resumely.local";
  const password =
    process.env.E2E_GALLERY_PASSWORD ??
    process.env.PAGES_GALLERY_PASSWORD ??
    env.NEXT_PUBLIC_DEV_LOGIN_PASSWORD;

  if (!password) {
    return null;
  }

  return { email, password };
}

export async function loginGalleryAccount(page: Page, creds: GalleryCredentials) {
  await page.goto("/login");
  await page.getByLabel("Email").fill(creds.email);
  await page.getByLabel("Password").fill(creds.password);
  await page.getByRole("button", { name: /sign in/i }).click();
  await page.waitForURL(/\/dashboard/, { timeout: 30_000 });
}