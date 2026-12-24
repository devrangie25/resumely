import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { AppHeader } from "@/components/app-header";
import { ProfileHero } from "@/components/profile/profile-hero";
import { ProfilePageTabs } from "@/components/profile/profile-page-tabs";
import { buttonVariants } from "@/components/ui/button";
import { getConnectedIdentityProviders } from "@/lib/auth/identities";
import { getProfileCompletion } from "@/lib/profile/completion";
import { profileToEditorContent } from "@/lib/profile/content";
import { getProfile } from "@/lib/profile/actions";
import { privateAppMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  title: "Profile",
  ...privateAppMetadata,
};

function ProfileTabsFallback() {
  return (
    <div className="h-48 animate-pulse rounded-xl border bg-muted/40" aria-hidden />
  );
}

export default async function ProfilePage() {
  const [{ profile, email, error: profileError }, identityProviders] =
    await Promise.all([getProfile(), getConnectedIdentityProviders()]);

  const editorContent = profileToEditorContent(profile, email);
  const completion = getProfileCompletion(editorContent);

  return (
    <div className="flex min-h-full flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <AppHeader email={email} />
      <main
        id="main-content"
        className="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-6 sm:py-8"
      >
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">
              <Link
                href="/dashboard"
                className="underline-offset-4 hover:underline"
              >
                Dashboard
              </Link>{" "}
              / Profile
            </p>
            <h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
              Your profile
            </h1>
            <p className="mt-1 text-pretty text-sm text-muted-foreground">
              Save your resume details once — personal info, summary, experience,
              education, and more. Choose to use them when you create a new
              resume.
            </p>
          </div>
          <Link
            href="/dashboard"
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "shrink-0 self-start",
            })}
          >
            Back
          </Link>
        </div>

        <div className="grid min-w-0 gap-6">
          <ProfileHero
            fullName={editorContent.personal.fullName}
            headline={editorContent.personal.headline}
            authEmail={email}
            completion={completion}
            navigationContent={{
              personal: editorContent.personal,
              summary: editorContent.summary,
            }}
          />

          <Suspense fallback={<ProfileTabsFallback />}>
            <ProfilePageTabs
              profile={profile}
              email={email}
              identityProviders={identityProviders}
              profileError={profileError}
            />
          </Suspense>
        </div>
      </main>
    </div>
  );
}