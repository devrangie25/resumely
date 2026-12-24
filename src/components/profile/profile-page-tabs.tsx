"use client";

import { FileTextIcon, ShieldIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { cn } from "cn";

import { ConnectedAccounts } from "@/components/profile/connected-accounts";
import { CredentialsForm } from "@/components/profile/credentials-form";
import { ProfileEditor } from "@/components/profile/profile-editor";
import { ProfilePanel } from "@/components/profile/profile-panel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProfileRow } from "@/lib/profile/defaults";

type ProfileTab = "resume" | "account";

function parseTab(value: string | null): ProfileTab {
  return value === "account" ? "account" : "resume";
}

export function ProfilePageTabs({
  profile,
  email,
  identityProviders,
  profileError,
}: {
  profile: ProfileRow | null;
  email: string;
  identityProviders: string[];
  profileError: string | null;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tab = parseTab(searchParams.get("tab"));
  const hasEmailProvider = identityProviders.includes("email");

  function handleTabChange(value: string | number | null) {
    const next = value === "account" ? "account" : "resume";
    const params = new URLSearchParams(searchParams.toString());
    if (next === "resume") {
      params.delete("tab");
    } else {
      params.set("tab", next);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div className="grid min-w-0 gap-6">
      {profileError ? (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {profileError} Refresh the page or try again from the dashboard.
        </div>
      ) : null}

      <Tabs value={tab} onValueChange={handleTabChange} className="gap-4">
        <TabsList
          variant="default"
          className="grid h-11 w-full grid-cols-2 gap-1 rounded-xl border border-border/60 bg-muted/30 p-1 sm:h-10 sm:max-w-xl"
        >
          <TabsTrigger
            value="resume"
            className={cn(
              "min-h-9 flex-1 gap-1.5 rounded-lg px-2 py-2 text-xs sm:min-h-0 sm:gap-2 sm:px-3 sm:text-sm",
              "data-active:bg-primary data-active:text-primary-foreground data-active:shadow-sm",
              "dark:data-active:bg-primary dark:data-active:text-primary-foreground",
            )}
          >
            <FileTextIcon className="size-4 shrink-0" aria-hidden />
            <span className="truncate">
              <span className="sm:hidden">Resume</span>
              <span className="hidden sm:inline">Resume details</span>
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="account"
            className={cn(
              "min-h-9 flex-1 gap-1.5 rounded-lg px-2 py-2 text-xs sm:min-h-0 sm:gap-2 sm:px-3 sm:text-sm",
              "data-active:bg-primary data-active:text-primary-foreground data-active:shadow-sm",
              "dark:data-active:bg-primary dark:data-active:text-primary-foreground",
            )}
          >
            <ShieldIcon className="size-4 shrink-0" aria-hidden />
            <span className="truncate">
              <span className="sm:hidden">Account</span>
              <span className="hidden sm:inline">Account &amp; security</span>
            </span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="resume" className="mt-0 min-w-0">
          <ProfilePanel
            title="Resume details"
            description="Personal info, summary, experience, education, and more. These fields can be applied when you create a new resume."
          >
            <ProfileEditor
              key={`${profile?.updated_at ?? "new"}-${email}`}
              profile={profile}
              authEmail={email}
            />
          </ProfilePanel>
        </TabsContent>

        <TabsContent value="account" className="mt-0 min-w-0 grid gap-6">
          <ProfilePanel
            title="Sign-in methods"
            description="Connect or manage how you sign in to Resumely."
          >
            <ConnectedAccounts identityProviders={identityProviders} />
          </ProfilePanel>

          <ProfilePanel
            title="Account credentials"
            description={
              hasEmailProvider
                ? "View your sign-in email and update your password."
                : "You sign in with a linked provider. Password sign-in is not enabled for this account."
            }
          >
            {hasEmailProvider ? (
              <CredentialsForm email={email} showPasswordForm />
            ) : (
              <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
                To use a password, you would need an email-and-password sign-in
                method. For now, continue signing in with your connected OAuth
                provider, or link another provider above.
              </div>
            )}
          </ProfilePanel>
        </TabsContent>
      </Tabs>
    </div>
  );
}